import React, { useState } from 'react';
import {
    View,
    TouchableOpacity,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, Chrome } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TypographyH2, TypographyMuted, TypographySmall } from '@/components/ui/typography';

export default function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = () => {
        // Implement login logic here
        router.replace('/(tabs)');
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <StatusBar style="dark" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <ScrollView contentContainerClassName="grow px-6 pt-5 pb-10" showsVerticalScrollIndicator={false}>
                    <View className="mt-5 mb-10">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            className="mb-6 w-10 h-10 rounded-xl bg-slate-50 justify-center items-center border border-slate-100"
                        >
                            <ArrowLeft size={24} color="#334155" />
                        </TouchableOpacity>
                        <TypographyH2 className="mb-2 text-slate-900">Halo Lagi! 👋</TypographyH2>
                        <TypographyMuted>Selamat datang kembali, kami rindu!</TypographyMuted>
                    </View>

                    <View className="gap-5">
                        <View>
                            <Input
                                label="Email"
                                placeholder="Masukkan email anda"
                                value={email}
                                onChangeText={setEmail}
                                autoCapitalize="none"
                                keyboardType="email-address"
                                className="pl-10" // Add padding for icon overlay if strictly needed, but simplifies without absolute icon for now or we can implement IconInput later. 
                            // Shadcn input doesn't have internal icon by default, but let's keep it clean. 
                            // Or I can wrap Input in a View relative and place icon absolute.
                            />
                        </View>

                        <View>
                            <Input
                                label="Kata Sandi"
                                placeholder="Masukkan kata sandi"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                            />
                            <TouchableOpacity
                                className="absolute right-3 top-9" // Adjust position based on label height
                                onPress={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <EyeOff size={20} color="#94a3b8" />
                                ) : (
                                    <Eye size={20} color="#94a3b8" />
                                )}
                            </TouchableOpacity>
                            <TouchableOpacity className="self-end mt-2">
                                <TypographySmall className="text-blue-600">Lupa kata sandi?</TypographySmall>
                            </TouchableOpacity>
                        </View>

                        <Button
                            label="Masuk"
                            size="lg"
                            onPress={handleLogin}
                            className="mt-2 bg-blue-600 shadow-lg shadow-blue-500/20"
                        />

                        <View className="flex-row items-center my-4">
                            <View className="flex-1 h-px bg-slate-100" />
                            <TypographyMuted className="mx-4 text-xs">Atau masuk dengan</TypographyMuted>
                            <View className="flex-1 h-px bg-slate-100" />
                        </View>

                        <View className="flex-row justify-center gap-4">
                            <TouchableOpacity className="w-14 h-14 rounded-2xl border border-slate-200 bg-white justify-center items-center">
                                {/* Lucide doesn't have Google/Apple branding icons usually, sticking to generic or text if needed, but for now placeholder or custom svg could be used. Using generic Chrome as placeholder for Google */}
                                <Chrome size={24} color="#EA4335" />
                            </TouchableOpacity>
                            {/* Just a simple box for Apple */}
                            <TouchableOpacity className="w-14 h-14 rounded-2xl border border-slate-200 bg-white justify-center items-center">
                                <View className="w-6 h-6 bg-black rounded-sm" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>

                <View className="flex-row justify-center py-5 border-t border-slate-50">
                    <TypographyMuted>Belum punya akun? </TypographyMuted>
                    <TouchableOpacity onPress={() => router.push('/auth/register')}>
                        <TypographySmall className="text-blue-600 ml-1">Daftar Sekarang</TypographySmall>
                    </TouchableOpacity>
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
