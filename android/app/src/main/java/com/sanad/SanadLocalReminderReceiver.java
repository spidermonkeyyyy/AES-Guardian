package com.sanad;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;

import org.json.JSONObject;

public class SanadLocalReminderReceiver extends BroadcastReceiver {
  @Override
  public void onReceive(Context context, Intent intent) {
    ensureChannel(context);
    int milestoneId = intent == null ? -1 : intent.getIntExtra("milestone_id", -1);
    int incidentId = intent == null ? -1 : intent.getIntExtra("incident_id", -1);
    int carePlanId = intent == null ? -1 : intent.getIntExtra("care_plan_id", -1);
    int ownerUserId = intent == null ? -1 : intent.getIntExtra("owner_user_id", -1);
    if (milestoneId <= 0 || incidentId <= 0 || carePlanId <= 0 || ownerUserId <= 0) return;
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
        context.checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS)
            != android.content.pm.PackageManager.PERMISSION_GRANTED) {
      return;
    }

    Intent launch = new Intent(context, MainActivity.class);
    launch.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
    launch.putExtra("milestone_id", milestoneId);
    launch.putExtra("incident_id", incidentId);
    launch.putExtra("care_plan_id", carePlanId);
    launch.putExtra("owner_user_id", ownerUserId);

    SharedPreferences prefs = context.getSharedPreferences(
        SanadLocalNotificationsModule.PREFS_NAME,
        Context.MODE_PRIVATE
    );
    try {
      JSONObject payload = new JSONObject();
      payload.put("milestoneId", milestoneId);
      payload.put("incidentId", incidentId);
      payload.put("carePlanId", carePlanId);
      payload.put("ownerUserId", ownerUserId);
      prefs.edit()
          .putString(SanadLocalNotificationsModule.KEY_LAUNCH_PAYLOAD, payload.toString())
          .apply();
    } catch (Exception ignored) {
      prefs.edit().remove(SanadLocalNotificationsModule.KEY_LAUNCH_PAYLOAD).apply();
    }

    PendingIntent contentIntent = PendingIntent.getActivity(
        context,
        stableRequestCode(milestoneId),
        launch,
        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
    );

    NotificationManagerCompat.from(context).notify(
        stableRequestCode(milestoneId),
        new NotificationCompat.Builder(context, SanadLocalNotificationsModule.CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle("Local reminder")
            .setContentText("Local reminder")
            .setContentIntent(contentIntent)
            .setAutoCancel(true)
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .build()
    );
  }

  private int stableRequestCode(int milestoneId) {
    int hash = 31 * milestoneId;
    return 0x5A000000 + (hash & 0x00FFFFFF);
  }

  private void ensureChannel(Context context) {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
      NotificationManager manager =
          (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
      if (manager == null) return;
      NotificationChannel existing = manager.getNotificationChannel(
          SanadLocalNotificationsModule.CHANNEL_ID);
      if (existing == null) {
        NotificationChannel channel = new NotificationChannel(
            SanadLocalNotificationsModule.CHANNEL_ID,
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
}
