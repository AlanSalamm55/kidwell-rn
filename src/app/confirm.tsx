// 04 Check and book, and 04e the phone error state.
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, View, type TextInputInstance } from 'react-native';

import { VisitSummary } from '@/components/Booking';
import { GuardRedirect } from '@/components/Guard';
import { Header, Screen } from '@/components/Screen';
import { AppText, Button, Card, Icon, Input, Toggle } from '@/components/ui';
import { colors, radius, TAP, tints } from '@/constants/theme';
import { CHILDREN, findDoctor, isValidPhone } from '@/data/clinic';
import { useStore } from '@/store/visits';

export default function Confirm() {
  const { draft, phone, setPhone, updateDraft } = useStore();
  const [touched, setTouched] = useState(false);
  const phoneRef = useRef<TextInputInstance>(null);

  const doctor = findDoctor(draft?.doctorId);
  if (!draft || !draft.time || !doctor) return <GuardRedirect to="/doctors" />;

  const phoneError = touched && !isValidPhone(phone);

  const submit = () => {
    setTouched(true);
    if (!isValidPhone(phone)) {
      phoneRef.current?.focus();
      return;
    }
    setPhone(phone.trim());
    router.push('/booking');
  };

  return (
    <Screen title="Check and book" header={<Header title="Check and book" fallback="/doctors" />} cta={<Button title="Confirm booking" onPress={submit} />}>
      <VisitSummary doctor={doctor} day={draft.day} time={draft.time} />

      <AppText variant="bodyStrong" style={styles.label} accessibilityRole="header">
        Who is this visit for?
      </AppText>
      <View style={styles.kids} accessibilityRole="radiogroup">
        {CHILDREN.map((c) => {
          const on = draft.childId === c.id;
          return (
            <Pressable
              key={c.id}
              accessibilityRole="radio"
              accessibilityState={{ selected: on, checked: on }}
              accessibilityLabel={c.name}
              onPress={() => updateDraft({ childId: c.id })}
              style={({ pressed }) => [styles.kid, on && styles.kidOn, pressed && !on && { backgroundColor: colors.primarySoft }]}>
              <View style={[styles.kidInitial, { backgroundColor: tints[c.tint] }]}>
                <AppText variant="smallStrong" style={{ fontSize: 14 }}>
                  {c.initial}
                </AppText>
              </View>
              <AppText variant="button" color={on ? colors.primary : colors.ink}>
                {c.name}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <AppText variant="bodyStrong" style={styles.label}>
        Parent’s phone
      </AppText>
      <Input
        inputRef={phoneRef}
        error={phoneError}
        value={phone}
        onChangeText={setPhone}
        onBlur={() => phone.trim() && setTouched(true)}
        keyboardType="phone-pad"
        autoComplete="tel"
        textContentType="telephoneNumber"
        placeholder="0750 123 4567"
        accessibilityLabel="Parent’s phone"
      />
      {phoneError ? (
        <View style={styles.error} accessibilityLiveRegion="polite" accessibilityRole="alert">
          <Icon name="alert-circle-filled" size={17} color={colors.error} />
          <AppText variant="smallStrong" color={colors.error} style={{ fontSize: 14 }}>
            Use 11 digits, like 0750 123 4567
          </AppText>
        </View>
      ) : null}

      <AppText variant="bodyStrong" style={styles.label}>
        Reason for visit (optional)
      </AppText>
      <Input
        value={draft.reason}
        onChangeText={(reason) => updateDraft({ reason })}
        placeholder="Fever and a cough since Monday"
        accessibilityLabel="Reason for visit (optional)"
        maxLength={120}
        returnKeyType="done"
      />

      <Card style={styles.toggle}>
        <View style={styles.bell}>
          <Icon name="bell" size={18} color={colors.ink} />
        </View>
        <AppText variant="body" style={{ flex: 1, fontSize: 16 }}>
          Remind me the day before
        </AppText>
        <Toggle value={draft.remind} onChange={(remind) => updateDraft({ remind })} label="Remind me the day before" />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: 20, marginBottom: 10 },
  kids: { flexDirection: 'row', gap: 10 },
  kid: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 50,
    paddingLeft: 8,
    paddingRight: 20,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  kidOn: { borderColor: colors.primary, borderWidth: 1.5, backgroundColor: colors.primarySoft },
  kidInitial: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  error: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 20, paddingVertical: 12, minHeight: TAP + 20 },
  bell: { width: 38, height: 38, borderRadius: 12, backgroundColor: colors.tintYellow, alignItems: 'center', justifyContent: 'center' },
});
