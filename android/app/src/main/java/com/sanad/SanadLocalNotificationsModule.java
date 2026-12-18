package com.sanad;

import android.Manifest;
import android.app.Activity;
import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import androidx.annotation.NonNull;
import androidx.core.app.ActivityCompat;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;

import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.modules.core.PermissionAwareActivity;
import com.facebook.react.modules.core.PermissionListener;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;
import java.util.HashSet;
import java.util.Iterator;
import java.util.Set;

public class SanadLocalNotificationsModule extends ReactContextBaseJavaModule
    implements PermissionListener {
  static final String CHANNEL_ID = "sanad_local_reminders";
  static final String PREFS_NAME = "sanad_local_notifications";
  static final String KEY_SCHEDULED_IDS = "scheduled_milestone_ids";
  static final String KEY_LAUNCH_PAYLOAD = "launch_payload";
  static final String KEY_DESIRED_REMINDERS = "desired_reminders";

  private static final int NOTIFICATION_PERMISSION_REQUEST = 48124;
  private Promise permissionPromise;

  SanadLocalNotificationsModule(ReactApplicationContext context) {
    super(context);
  }

  @NonNull
  @Override
  public String getName() {
    return "SanadLocalNotifications";
  }

  private void ensureChannel() {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
      NotificationManager manager = (NotificationManager) getReactApplicationContext()
          .getSystemService(Context.NOTIFICATION_SERVICE);
      if (manager == null) return;
      NotificationChannel channel = manager.getNotificationChannel(CHANNEL_ID);
      if (channel == null) {
        channel = new NotificationChannel(
            CHANNEL_ID,
            "Local reminder",
            NotificationManager.IMPORTANCE_DEFAULT
        );
        channel.setDescription("Local follow-up reminders");
        channel.enableLights(false);
        channel.enableVibration(false);
        channel.setSound(null, null);
        manager.createNotificationChannel(channel);
      }
    }
  }

  @ReactMethod
  public void getPermissionState(Promise promise) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
      promise.resolve(permissionMap("granted"));
      return;
    }
    Activity activity = getCurrentActivity();
    if (activity == null) {
      promise.resolve(permissionMap("unavailable"));
      return;
    }
    int granted = ContextCompat.checkSelfPermission(activity, Manifest.permission.POST_NOTIFICATIONS);
    if (granted == android.content.pm.PackageManager.PERMISSION_GRANTED) {
      promise.resolve(permissionMap("granted"));
    } else {
      boolean shouldExplain = ActivityCompat.shouldShowRequestPermissionRationale(
          activity, Manifest.permission.POST_NOTIFICATIONS);
      promise.resolve(permissionMap(shouldExplain ? "denied" : "denied"));
    }
  }

  private WritableMap permissionMap(String state) {
    WritableMap map = Arguments.createMap();
    map.putString("state", state);
    return map;
  }

  @ReactMethod
  public void requestPermission(Promise promise) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
      promise.resolve(permissionMap("granted"));
      return;
    }
    Activity activity = getCurrentActivity();
    if (!(activity instanceof PermissionAwareActivity)) {
      promise.resolve(permissionMap("unavailable"));
      return;
    }
    if (permissionPromise != null) {
      promise.resolve(permissionMap("denied"));
      return;
    }
    permissionPromise = promise;
    ((PermissionAwareActivity) activity).requestPermissions(
        new String[]{Manifest.permission.POST_NOTIFICATIONS},
        NOTIFICATION_PERMISSION_REQUEST,
        this
    );
  }

  @Override
  public boolean onRequestPermissionsResult(
      int requestCode,
      String[] permissions,
      int[] grantResults
  ) {
    if (requestCode != NOTIFICATION_PERMISSION_REQUEST || permissionPromise == null) return false;
    boolean granted = grantResults.length > 0 &&
        grantResults[0] == android.content.pm.PackageManager.PERMISSION_GRANTED;
    permissionPromise.resolve(permissionMap(granted ? "granted" : "denied"));
    permissionPromise = null;
    return true;
  }

  @ReactMethod
  public void openSettings(Promise promise) {
    Activity activity = getCurrentActivity();
    if (activity == null) {
      promise.reject("NO_ACTIVITY", "Android settings unavailable.");
      return;
    }
    Intent intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
    intent.setData(Uri.parse("package:" + activity.getPackageName()));
    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
    activity.startActivity(intent);
    promise.resolve(null);
  }

  private long parseTargetMillis(String targetDate) {
    try {
      String[] parts = targetDate.split("-");
      if (parts.length != 3) return -1;
      int year = Integer.parseInt(parts[0]);
      int month = Integer.parseInt(parts[1]) - 1;
      int day = Integer.parseInt(parts[2]);
      Calendar calendar = Calendar.getInstance();
      calendar.set(Calendar.YEAR, year);
      calendar.set(Calendar.MONTH, month);
      calendar.set(Calendar.DAY_OF_MONTH, day);
      calendar.set(Calendar.HOUR_OF_DAY, 9);
      calendar.set(Calendar.MINUTE, 0);
      calendar.set(Calendar.SECOND, 0);
      calendar.set(Calendar.MILLISECOND, 0);
      if (calendar.get(Calendar.YEAR) != year ||
          calendar.get(Calendar.MONTH) != month ||
          calendar.get(Calendar.DAY_OF_MONTH) != day) return -1;
      return calendar.getTimeInMillis();
    } catch (Exception error) {
      return -1;
    }
  }

  private int stableRequestCode(int milestoneId) {
    int hash = 0;
    hash = 31 * hash + milestoneId;
    return 0x5A000000 + (hash & 0x00FFFFFF);
  }

  @ReactMethod
  public void reconcileReminders(String desiredJson, Promise promise) {
    ensureChannel();
    Context context = getReactApplicationContext();
    SharedPreferences preferences = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
    Set<String> previous = new HashSet<>(preferences.getStringSet(KEY_SCHEDULED_IDS, new HashSet<>()));
    Set<String> desiredIds = new HashSet<>();
    AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
    int scheduled = 0;
    int cancelled = 0;

    if (alarmManager == null) {
      promise.reject("ALARM_MANAGER_UNAVAILABLE", "Android alarm manager unavailable.");
      return;
    }

    try {
      JSONArray desired = new JSONArray(desiredJson);
      for (int index = 0; index < desired.length(); index++) {
        JSONObject item = desired.optJSONObject(index);
        if (item == null) continue;
        int milestoneId = item.optInt("milestoneId", -1);
        int incidentId = item.optInt("incidentId", -1);
        int carePlanId = item.optInt("carePlanId", -1);
        int ownerUserId = item.optInt("ownerUserId", -1);
        String targetDate = item.optString("targetDate", "");
        if (milestoneId <= 0 || incidentId <= 0 || carePlanId <= 0 ||
            ownerUserId <= 0 || targetDate.trim().isEmpty()) continue;
        long triggerMillis = parseTargetMillis(targetDate);
        if (triggerMillis <= 0 || triggerMillis <= System.currentTimeMillis()) continue;

        String stableId = String.valueOf(milestoneId);
        desiredIds.add(stableId);

        Intent intent = new Intent(context, SanadLocalReminderReceiver.class);
        intent.putExtra("milestone_id", milestoneId);
        intent.putExtra("incident_id", incidentId);
        intent.putExtra("care_plan_id", carePlanId);
        intent.putExtra("owner_user_id", ownerUserId);

        PendingIntent pendingIntent = PendingIntent.getBroadcast(
            context,
            stableRequestCode(milestoneId),
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        alarmManager.cancel(pendingIntent);
        long windowLengthMillis = 15 * 60 * 1000L;
        alarmManager.setWindow(
            AlarmManager.RTC_WAKEUP,
            triggerMillis,
            windowLengthMillis,
            pendingIntent
        );
        scheduled++;
      }

      for (String staleId : previous) {
        if (desiredIds.contains(staleId)) continue;
        try {
          int milestoneId = Integer.parseInt(staleId);
          Intent intent = new Intent(context, SanadLocalReminderReceiver.class);
          PendingIntent pendingIntent = PendingIntent.getBroadcast(
              context,
              stableRequestCode(milestoneId),
              intent,
              PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
          );
          alarmManager.cancel(pendingIntent);
          cancelled++;
        } catch (NumberFormatException ignored) {
          cancelled++;
        }
      }

      SharedPreferences.Editor editor = preferences.edit();
      editor.putStringSet(KEY_SCHEDULED_IDS, desiredIds);
      editor.putString(KEY_DESIRED_REMINDERS, desiredJson);
      editor.apply();
      WritableMap result = Arguments.createMap();
      result.putInt("scheduled", scheduled);
      result.putInt("cancelled", cancelled);
      promise.resolve(result);
    } catch (Exception error) {
      promise.reject("RECONCILE_FAILED", error);
    }
  }

  @ReactMethod
  public void cancelAllReminders(Promise promise) {
    Context context = getReactApplicationContext();
    AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
    SharedPreferences preferences = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
    Set<String> previous = new HashSet<>(preferences.getStringSet(KEY_SCHEDULED_IDS, new HashSet<>()));
    if (alarmManager != null) {
      for (String id : previous) {
        try {
          int milestoneId = Integer.parseInt(id);
          Intent intent = new Intent(context, SanadLocalReminderReceiver.class);
          PendingIntent pendingIntent = PendingIntent.getBroadcast(
              context,
              stableRequestCode(milestoneId),
              intent,
              PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
          );
          alarmManager.cancel(pendingIntent);
        } catch (NumberFormatException ignored) {
        }
      }
    }
    preferences.edit()
        .remove(KEY_SCHEDULED_IDS)
        .remove(KEY_DESIRED_REMINDERS)
        .apply();
    promise.resolve(null);
  }

  @ReactMethod
  public void cancelReminder(int milestoneId, Promise promise) {
    Context context = getReactApplicationContext();
    AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
    if (alarmManager != null) {
      Intent intent = new Intent(context, SanadLocalReminderReceiver.class);
      PendingIntent pendingIntent = PendingIntent.getBroadcast(
          context,
          stableRequestCode(milestoneId),
          intent,
          PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
      );
      alarmManager.cancel(pendingIntent);
    }
    SharedPreferences preferences = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
    Set<String> previous = new HashSet<>(preferences.getStringSet(KEY_SCHEDULED_IDS, new HashSet<>()));
    previous.remove(String.valueOf(milestoneId));
    preferences.edit().putStringSet(KEY_SCHEDULED_IDS, previous).apply();
    promise.resolve(null);
  }

  @ReactMethod
  public void getLaunchPayload(Promise promise) {
    SharedPreferences preferences = getReactApplicationContext()
        .getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
    String payload = preferences.getString(KEY_LAUNCH_PAYLOAD, null);
    if (payload == null) {
      promise.resolve(null);
      return;
    }
    try {
      JSONObject object = new JSONObject(payload);
      WritableMap map = Arguments.createMap();
      map.putInt("incidentId", object.optInt("incidentId", -1));
      map.putInt("milestoneId", object.optInt("milestoneId", -1));
      if (object.has("carePlanId")) {
        map.putInt("carePlanId", object.optInt("carePlanId", -1));
      }
      promise.resolve(map);
    } catch (Exception error) {
      promise.resolve(null);
    }
  }

  @ReactMethod
  public void clearLaunchPayload(Promise promise) {
    getReactApplicationContext()
        .getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        .edit()
        .remove(KEY_LAUNCH_PAYLOAD)
        .apply();
    promise.resolve(null);
  }
}
