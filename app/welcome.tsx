import React from 'react';
import { View, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Button } from '@/components/ui/button';
import { TypographyH1, TypographyP, TypographyMuted } from '@/components/ui/typography';

export default function WelcomeScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-white">
            <StatusBar style="dark" />
            <View className="flex-1 justify-between px-6 pt-16 pb-10">
                <View className="items-center mt-5">
                    <View className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-blue-50 -z-10" />
                    <TypographyH1 className="text-blue-600 mb-2 text-center text-3xl">TemanLansia</TypographyH1>
                    <TypographyP className="text-center text-slate-500 max-w-[80%]">
                        Menemani dan merawat orang tersayang dengan pelayanan sepenuh hati.
                    </TypographyP>
                </View>

                <View className="flex-1 items-center justify-center">
                    {/* Placeholder for an illustration */}
                    <View className="w-64 h-64 bg-blue-50 rounded-full justify-center items-center">
                        <TypographyH1 className="text-6xl">❤️</TypographyH1>
                    </View>
                </View>

                <View className="gap-4 mb-5">
                    <Button
                        variant="default"
                        size="lg"
                        label="Masuk"
                        onPress={() => router.push('/auth/login')}
                        className="bg-blue-600 shadow-blue-500/20 shadow-lg"
                    />

                    <Button
                        variant="outline"
                        size="lg"
                        label="Daftar Akun"
                        onPress={() => router.push('/auth/register')}
                        className="border-slate-200"
                    />

                    <Button
                        variant="ghost"
                        size="sm"
                        label="Masuk sebagai Tamu"
                        labelClasses="text-slate-400 font-normal"
                        onPress={() => router.replace('/(tabs)')}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}
