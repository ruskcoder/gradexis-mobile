/**
 * Web (PWA) version of `microsoft-webview.tsx`.
 *
 * The native flow hosts the portal's Microsoft sign-in in a WebView and reads
 * the resulting HttpOnly session cookies out of the native cookie store. A
 * browser can do neither — it can't embed another site's login, and it can
 * never read another origin's HttpOnly cookies — so Microsoft SSO can't work on
 * web without a server-side redirect flow. Until then, explain and send the user
 * back to the other sign-in options.
 */

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import * as React from 'react';
import { Modal, View } from 'react-native';

export function MicrosoftWebView({
  visible,
  onCancel,
}: {
  visible: boolean;
  ssoUrl: string;
  portalLink: string;
  silent?: boolean;
  onCaptured: (cookies: string) => void;
  onCancel: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View className="flex-1 items-center justify-center bg-black/50 px-6">
        <View className="w-full max-w-sm gap-3 rounded-2xl bg-white p-5">
          <Text className="text-base font-semibold text-black">Microsoft sign-in unavailable</Text>
          <Text className="text-sm text-black/70">
            Signing in with Microsoft only works in the Gradiate app. Use another sign-in method on
            the web, or install the app.
          </Text>
          <Button onPress={onCancel}>
            <Text>OK</Text>
          </Button>
        </View>
      </View>
    </Modal>
  );
}
