package com.sanad;

import android.app.Activity;
import android.os.Build;
import android.view.HapticFeedbackConstants;
import android.view.View;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class SanadHapticsModule extends ReactContextBaseJavaModule {
  SanadHapticsModule(ReactApplicationContext context) {
    super(context);
  }

  @NonNull
  @Override
  public String getName() {
    return "SanadHaptics";
  }

  @ReactMethod
  public void trigger(String feedbackType) {
    final int feedbackConstant;
    switch (feedbackType) {
      case "selection":
      case "toggle":
      case "favorite":
        feedbackConstant = HapticFeedbackConstants.CONTEXT_CLICK;
        break;
      case "confirmation":
      case "importantAction":
        feedbackConstant = Build.VERSION.SDK_INT >= Build.VERSION_CODES.R
            ? HapticFeedbackConstants.CONFIRM
            : HapticFeedbackConstants.CONTEXT_CLICK;
        break;
      default:
        throw new IllegalArgumentException("Unsupported haptic feedback type");
    }

    Activity activity = getCurrentActivity();
    if (activity == null) {
      return;
    }

    activity.runOnUiThread(() -> {
      View decorView = activity.getWindow().getDecorView();
      decorView.performHapticFeedback(feedbackConstant);
    });
  }
}
