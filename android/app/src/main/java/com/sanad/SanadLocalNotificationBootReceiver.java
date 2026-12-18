package com.sanad;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;

public class SanadLocalNotificationBootReceiver extends BroadcastReceiver {
  @Override
  public void onReceive(Context context, Intent intent) {
    if (intent == null || !Intent.ACTION_BOOT_COMPLETED.equals(intent.getAction())) return;
    SharedPreferences preferences = context.getSharedPreferences(
        SanadLocalNotificationsModule.PREFS_NAME,
        Context.MODE_PRIVATE
    );
    String desiredJson = preferences.getString(
        SanadLocalNotificationsModule.KEY_DESIRED_REMINDERS,
        "[]"
    );
    AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
    if (alarmManager == null) return;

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
        long triggerMillis = parseTargetMillis(targetDate);
        if (milestoneId <= 0 || incidentId <= 0 || carePlanId <= 0 ||
            ownerUserId <= 0 || triggerMillis <= System.currentTimeMillis()) continue;

        Intent reminder = new Intent(context, SanadLocalReminderReceiver.class);
        reminder.putExtra("milestone_id", milestoneId);
        reminder.putExtra("incident_id", incidentId);
        reminder.putExtra("care_plan_id", carePlanId);
        reminder.putExtra("owner_user_id", ownerUserId);
        PendingIntent pendingIntent = PendingIntent.getBroadcast(
            context,
            0x5A000000 + ((31 * milestoneId) & 0x00FFFFFF),
            reminder,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        long windowLengthMillis = 15 * 60 * 1000L;
        alarmManager.setWindow(
            AlarmManager.RTC_WAKEUP,
            triggerMillis,
            windowLengthMillis,
            pendingIntent
        );
      }
    } catch (Exception ignored) {
    }
  }

  private long parseTargetMillis(String targetDate) {
    try {
      String[] parts = targetDate.split("-");
      if (parts.length != 3) return -1;
      Calendar calendar = Calendar.getInstance();
      calendar.set(Calendar.YEAR, Integer.parseInt(parts[0]));
      calendar.set(Calendar.MONTH, Integer.parseInt(parts[1]) - 1);
      calendar.set(Calendar.DAY_OF_MONTH, Integer.parseInt(parts[2]));
      calendar.set(Calendar.HOUR_OF_DAY, 9);
      calendar.set(Calendar.MINUTE, 0);
      calendar.set(Calendar.SECOND, 0);
      calendar.set(Calendar.MILLISECOND, 0);
      return calendar.getTimeInMillis();
    } catch (Exception error) {
      return -1;
    }
  }
}
