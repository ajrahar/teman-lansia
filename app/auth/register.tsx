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
import { ArrowLeft, Eye, EyeOff } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TypographyH2, TypographyMuted, TypographySmall } from '@/components/ui/typography';

export default function RegisterScreen() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleRegister = () => {
        // Implement register logic here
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
                        <TypographyH2 className="mb-2 text-slate-900">Buat Akun Baru 🚀</TypographyH2>
                        <TypographyMuted>Bergabunglah dengan komunitas kami sekarang.</TypographyMuted>
                    </View>

                    <View className="gap-5">
                        <View>
                            <Input
                                label="Nama Lengkap"
                                placeholder="Masukkan nama lengkap"
                                value={name}
                                onChangeText={setName}
                            />
                        </View>

                        <View>
                            <Input
                                label="Email"
                                placeholder="Masukkan email anda"
                                value={email}
                                onChangeText={setEmail}
                                autoCapitalize="none"
                                keyboardType="email-address"
                            />
                        </View>

                        <View>
                            <Input
                                label="Kata Sandi"
                                placeholder="Buat kata sandi"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                            />
                            <TouchableOpacity
                                className="absolute right-3 top-9"
                                onPress={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <EyeOff size={20} color="#94a3b8" />
                                ) : (
                                    <Eye size={20} color="#94a3b8" />
                                )}
                            </TouchableOpacity>
                            <TypographyMuted className="text-xs mt-1">Minimal 8 karakter dengan kombinasi huruf dan angka.</TypographyMuted>
                        </View>

                        <Button
                            label="Daftar Akun"
                            size="lg"
                            onPress={handleRegister}
                            className="mt-2 bg-blue-600 shadow-lg shadow-blue-500/20"
                        />
                    </View>
                </ScrollView>

                <View className="flex-row justify-center py-5 border-t border-slate-50">
                    <TypographyMuted>Sudah punya akun? </TypographyMuted>
                    <TouchableOpacity onPress={() => router.push('/auth/login')}>
                        <TypographySmall className="text-blue-600 ml-1">Masuk Disini</TypographySmall>
                    </TouchableOpacity>
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
