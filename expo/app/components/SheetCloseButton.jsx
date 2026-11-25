import React from 'react';
import { View } from 'react-native';
import { Button } from '../../../frontend/ui/Button';
import { Icon } from '../../../frontend/ui/Icon';
import { actionIcons } from '../../../frontend/ui/actionIcons';

// Native Liquid Glass is iOS-only; use a conventional surface on Android and web.
// Also draws the sheet's Back control (C-SHEET-NAV), which passes its own glyph and name.
export function SheetCloseButton({ onPress, color, children, accessibilityLabel = 'Close sheet' }) {
  return <View>
    <Button iconOnly diameter={44} tone="surface"
      accessibilityLabel={accessibilityLabel} onPress={onPress}>
      {children || <Icon spec={actionIcons.close} size={20} color={color} />}
    </Button>
  </View>;
}
