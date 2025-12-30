# Add project specific ProGuard rules here.
-keepattributes Signature
-keepattributes *Annotation*
-keep class com.gymates.app.data.** { *; }
-dontwarn okhttp3.**
-dontwarn retrofit2.**
