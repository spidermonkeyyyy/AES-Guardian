package com.sanad;

import android.app.Activity;

import androidx.annotation.NonNull;
import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import androidx.fragment.app.FragmentActivity;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;

import java.util.concurrent.Executor;

public class SanadBiometricModule extends ReactContextBaseJavaModule {
  SanadBiometricModule(ReactApplicationContext context) {
    super(context);
  }

  @NonNull
  @Override
  public String getName() {
    return "SanadBiometric";
  }

  @ReactMethod
  public void getAvailability(Promise promise) {
    BiometricManager manager = BiometricManager.from(getReactApplicationContext());
    int result = manager.canAuthenticate(
        BiometricManager.Authenticators.BIOMETRIC_STRONG |
        BiometricManager.Authenticators.DEVICE_CREDENTIAL
    );
    WritableMap availability = Arguments.createMap();
    availability.putBoolean("available", result == BiometricManager.BIOMETRIC_SUCCESS);
    availability.putBoolean("enrolled", result == BiometricManager.BIOMETRIC_SUCCESS);
    availability.putString("reason", availabilityReason(result));
    promise.resolve(availability);
  }

  @ReactMethod
  public void authenticate(String title, String subtitle, String cancelLabel, Promise promise) {
    Activity activity = getCurrentActivity();
    if (!(activity instanceof FragmentActivity)) {
      promise.reject("UNAVAILABLE", "Native biometric authentication requires a supported Android activity.");
      return;
    }

    BiometricManager manager = BiometricManager.from(getReactApplicationContext());
    int canAuthenticate = manager.canAuthenticate(
        BiometricManager.Authenticators.BIOMETRIC_STRONG |
        BiometricManager.Authenticators.DEVICE_CREDENTIAL
    );
    if (canAuthenticate != BiometricManager.BIOMETRIC_SUCCESS) {
      promise.reject("UNAVAILABLE", availabilityReason(canAuthenticate));
      return;
    }

    FragmentActivity fragmentActivity = (FragmentActivity) activity;
    Executor executor = ContextCompat.getMainExecutor(fragmentActivity);
    BiometricPrompt.AuthenticationCallback callback = new BiometricPrompt.AuthenticationCallback() {
      @Override
      public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult result) {
        WritableMap success = Arguments.createMap();
        success.putBoolean("success", true);
        promise.resolve(success);
      }

      @Override
      public void onAuthenticationError(int errorCode, CharSequence errString) {
        if (errorCode == BiometricPrompt.ERROR_CANCELED ||
            errorCode == BiometricPrompt.ERROR_USER_CANCELED ||
            errorCode == BiometricPrompt.ERROR_NEGATIVE_BUTTON) {
          promise.reject("CANCELLED", String.valueOf(errString));
          return;
        }
        if (errorCode == BiometricPrompt.ERROR_LOCKOUT ||
            errorCode == BiometricPrompt.ERROR_LOCKOUT_PERMANENT) {
          promise.reject("LOCKOUT", String.valueOf(errString));
          return;
        }
        promise.reject("FAILED", String.valueOf(errString));
      }

      @Override
      public void onAuthenticationFailed() {
        // Keep the native prompt open. Android reports the final outcome through
        // onAuthenticationError or onAuthenticationSucceeded.
      }
    };

    fragmentActivity.runOnUiThread(() -> {
      BiometricPrompt prompt = new BiometricPrompt(fragmentActivity, executor, callback);
      BiometricPrompt.PromptInfo promptInfo = new BiometricPrompt.PromptInfo.Builder()
          .setTitle(title)
          .setSubtitle(subtitle)
          .setAllowedAuthenticators(
              BiometricManager.Authenticators.BIOMETRIC_STRONG |
              BiometricManager.Authenticators.DEVICE_CREDENTIAL
          )
          .build();
      prompt.authenticate(promptInfo);
    });
  }

  private static String availabilityReason(int result) {
    switch (result) {
      case BiometricManager.BIOMETRIC_SUCCESS:
        return "available";
      case BiometricManager.BIOMETRIC_ERROR_NO_HARDWARE:
        return "no_hardware";
      case BiometricManager.BIOMETRIC_ERROR_HW_UNAVAILABLE:
        return "hardware_unavailable";
      case BiometricManager.BIOMETRIC_ERROR_NONE_ENROLLED:
        return "not_enrolled";
      case BiometricManager.BIOMETRIC_ERROR_SECURITY_UPDATE_REQUIRED:
        return "security_update_required";
      case BiometricManager.BIOMETRIC_ERROR_UNSUPPORTED:
        return "unsupported";
      default:
        return "unavailable";
    }
  }
}
