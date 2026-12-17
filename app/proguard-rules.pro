# Najmi Kids — règles R8

# Le pont JavaScript doit garder ses noms de méthodes (appelés depuis le WebView)
-keepclassmembers class com.alibadache.najmikids.MainActivity$Bridge {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class com.alibadache.najmikids.MainActivity { *; }

# Rappelé par le WebView par réflexion
-keepattributes JavascriptInterface
-keep class android.webkit.** { *; }

# build v1.4
