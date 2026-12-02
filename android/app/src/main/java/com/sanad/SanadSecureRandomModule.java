package com.sanad;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import java.security.SecureRandom;

public class SanadSecureRandomModule extends ReactContextBaseJavaModule {
  private final SecureRandom secureRandom = new SecureRandom();

  SanadSecureRandomModule(ReactApplicationContext context) {
    super(context);
  }

  @NonNull
  @Override
  public String getName() {
    return "SanadSecureRandom";
  }

  @ReactMethod(isBlockingSynchronousMethod = true)
  public String getRandomBytesHex(int byteLength) {
    if (byteLength < 16 || byteLength > 1024) {
      throw new IllegalArgumentException("Invalid random byte length");
    }
    byte[] bytes = new byte[byteLength];
    secureRandom.nextBytes(bytes);
    StringBuilder hex = new StringBuilder(bytes.length * 2);
    for (byte value : bytes) {
      hex.append(String.format("%02x", value & 0xff));
    }
    return hex.toString();
  }
}
