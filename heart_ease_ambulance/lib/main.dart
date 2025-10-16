import 'package:flutter/material.dart';
import 'auth_page.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import 'auth_callback_page.dart';


void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Supabase.initialize(
    url: 'https://xehshtmsqgimkgwwjvyy.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhlaHNodG1zcWdpbWtnd3dqdnl5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk4MTc0MjcsImV4cCI6MjA3NTM5MzQyN30.cmkgQzL631WHEBAKU9UBjfOA1Bkbx9QoOMC3iMj_uBQ',
  );
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'HeartEase Ambulance',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple),
      ),
      home: AuthPage(),
      // main.dart snippet (within MaterialApp)
      routes: {
        '/auth-callback': (_) => const AuthCallbackPage(),
    },

    );
  }
}
