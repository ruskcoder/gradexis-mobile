import { Alert, type AlertButton } from 'react-native';

/**
 * react-native-web ships `Alert.alert` as a silent no-op, so every error
 * message and confirmation in the app would vanish on web. Map it onto the
 * browser's own dialogs: one button → `window.alert`, otherwise
 * `window.confirm` (OK runs the first non-cancel button, Cancel runs the
 * cancel button). Three-button alerts lose their extra option.
 */
Alert.alert = (title: string, message?: string, buttons?: AlertButton[]) => {
  const text = [title, message].filter(Boolean).join('\n\n');

  if (!buttons || buttons.length <= 1) {
    window.alert(text);
    buttons?.[0]?.onPress?.();
    return;
  }

  const cancel = buttons.find((b) => b.style === 'cancel');
  const confirm = buttons.find((b) => b !== cancel) ?? buttons[buttons.length - 1];
  if (window.confirm(text)) confirm?.onPress?.();
  else cancel?.onPress?.();
};
