# SANAD ProGuard rules
# PFE prototype - release minification deferred to Stage 5+
# These rules are kept minimal and aligned with React Native's own rules.

# React Native
-keep class com.facebook.react.bridge.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }
-keep class com.facebook.react.uimanager.** { *; }
-keep class com.facebook.react.uimanager.annotations.** { *; }
-keep class com.facebook.react.views.scroll.* { *; }
-keep class com.facebook.react.views.text.* { *; }
-keep class com.facebook.react.views.textinput.* { *; }
-keep class com.facebook.react.views.view.* { *; }
-keep class com.facebook.react.views.scroll.* { *; }
-keep class com.facebook.react.views.modality.* { *; }
-keep class com.facebook.react.modules.** { *; }
-keep class com.facebook.react.devsupport.** { *; }
-keep class com.facebook.react.animated.** { *; }
-keep class com.facebook.react.views.scroll.* { *; }
-keep class com.facebook.react.views.viewpager.android.* { *; }
-keep class com.facebook.react.views.textinput.ReactTextInputManager** { *; }
-keep class com.facebook.react.views.text.ReactTextViewManager** { *; }
-keep class com.facebook.react.views.scroll.ReactScrollViewManager** { *; }
-keep class com.facebook.react.views.textinput.ReactTextInputManager** { *; }

# Keep native modules used by SANAD
-keep class com.sanad.SanadKeystoreModule { *; }
-keep class com.sanad.SanadBiometricModule { *; }
-keep class com.sanad.SanadLocalNotificationsModule { *; }
-keep class com.sanad.SanadLocalReminderReceiver { *; }
-keep class com.sanad.SanadLocalNotificationBootReceiver { *; }
-keep class com.sanad.SanadLocalNotificationBootReceiver { *; }
-keep class com.sanad.SanadPdfExporterModule { *; }
-keep class com.sanad.SanadSecureRandomModule { *; }
-keep class com.sanad.SanadHapticsModule { *; }

# React Native Reanimated
-keep class com.facebook.react.reanimated.** { *; }
-dontwarn com.facebook.react.reanimated.**
-keep class com.swmansion.reanimated.** { *; }
-dontwarn com.swmansion.reanimated.**

# React Native SVG
-keep class com.facebook.react.views.svg.** { *; }
-dontwarn com.facebook.react.views.svg.**

# React Native Gesture Handler
-keep class com.facebook.react.views.gesture.** { *; }
-dontwarn com.facebook.react.views.gesture.**
