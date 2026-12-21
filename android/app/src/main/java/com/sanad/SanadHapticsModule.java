package com.sanad;

import android.content.Context;
import android.os.Build;
import android.os.VibrationEffect;
import android.os.Vibrator;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import java.util.Arrays;
import java.util.List;

public class SanadHapticsModule extends ReactContextBaseJavaModule {
  private static final List<String> SUPPORTED_TYPES = Arrays.asList(
      "selection",
      "toggle",
      "favorite",
      "confirmation",
      "importantAction"
  );

  SanadHapticsModule(ReactApplicationContext context) {
    super(context);
  }

  @NonNull
  @Override
  public String getName() {
    return "SanadHaptics";
  }

  @ReactMethod
  public void trigger(String type) {
    if (type == null || !SUPPORTED_TYPES.contains(type)) {
      return;
    }

    Vibrator vibrator = (Vibrator) getReactApplicationContext()
        .getSystemService(Context.VIBRATOR_SERVICE);
    if (vibrator == null || !vibrator.hasVibrator()) {
      return;
    }
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
      vibrator.vibrate(VibrationEffect.createOneShot(50, VibrationEffect.DEFAULT_AMPLITUDE));
    } else {
      vibrator.vibrate(50);
    }
  }
}
