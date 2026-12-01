// 02 Choose a doctor: search, filter chips, Recent and All doctors.
import { router } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Welly } from '@/components/Brand';
import { Header, Screen } from '@/components/Screen';
import { useToast } from '@/components/Toast';
import { AppText, Avatar, Button, Card, Chip, Icon, IconButton, Label, Rating } from '@/components/ui';
import { colors, fonts, radius, TAP } from '@/constants/theme';
import { DOCTORS, type Category, type Doctor } from '@/data/clinic';
import { useStore } from '@/store/visits';

const FILTERS: { key: 'all' | Category; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'children', label: 'Children' },
  { key: 'family', label: 'Family' },
  { key: 'skin', label: 'Skin' },
];

const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

export default function Doctors() {
  const { nextFreeLabel, startDraft } = useStore();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | Category>('all');
  const [byRating, setByRating] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const toast = useToast({ aboveTabBar: true });

  const q = normalise(query).replace(/^dr /, '');
  let found = DOCTORS.filter((d) => {
    const hay = normalise(`${d.name} ${d.speciality} ${d.keywords}`);
    return (filter === 'all' || d.category === filter) && (!q || q.split(' ').every((w) => hay.includes(w)));
  });
  if (byRating) found = [...found].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  const recent = byRating ? [] : found.filter((d) => d.recent);
  const others = found.filter((d) => !recent.includes(d));

  const open = (d: Doctor) => {
    startDraft(d.id, d.firstFreeDay);
    router.push({ pathname: '/book/[doctorId]', params: { doctorId: d.id } });
  };

  const card = (d: Doctor) => {
    const free = nextFreeLabel(d.id);
    return (
      <Pressable
        key={d.id}
        accessibilityRole="button"
        accessibilityLabel={`${d.name}, ${d.speciality}, rated ${d.rating} from ${d.reviews} reviews, next free ${free}`}
        onPress={() => open(d)}>
        {({ pressed }) => (
          <Card style={[styles.doc, pressed && styles.docPressed]}>
            <Avatar initials={d.initials} tint={d.tint} size={52} />
            <View style={{ flex: 1, gap: 1 }}>
              <AppText variant="bodyStrong" style={{ fontSize: 17 }}>
                {d.name}
              </AppText>
              <AppText variant="small" color={colors.muted} style={{ fontSize: 13.5 }} numberOfLines={1}>
                {d.note ? `${d.speciality} · ${d.note}` : d.speciality}
              </AppText>
              <Rating rating={d.rating} reviews={d.reviews} />
            </View>
            <Chip label={free} />
          </Card>
        )}
      </Pressable>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <Screen
        title="Choose a doctor"
        withTabBar
        header={
          <Header
            title="Choose a doctor"
            right={
              <IconButton
                icon="filter-variant"
                label={byRating ? 'Sort: top rated first' : 'Sort: soonest first'}
                active={byRating}
                onPress={() => {
                  setByRating(!byRating);
                  toast.show({ text: !byRating ? 'Sorted by rating' : 'Sorted by soonest free time', icon: 'bar-chart-2' });
                }}
              />
            }
          />
        }>
        <View style={[styles.search, searchFocused && { borderColor: colors.primary, borderWidth: 1.5 }]}>
          <Icon name="search" size={20} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search doctor or speciality"
            placeholderTextColor={colors.placeholder}
            accessibilityLabel="Search doctor or speciality"
            autoCorrect={false}
            returnKeyType="search"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={styles.searchInput}
          />
          {query ? <IconButtonSmall onPress={() => setQuery('')} /> : null}
        </View>

        <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel="Filter doctors">
          {FILTERS.map((f) => {
            const on = f.key === filter;
            return (
              <Pressable
                key={f.key}
                accessibilityRole="radio"
                accessibilityLabel={`Filter: ${f.label}`}
                accessibilityState={{ selected: on, checked: on }}
                onPress={() => setFilter(f.key)}
                style={({ pressed }) => [styles.chip, on && styles.chipOn, pressed && !on && { backgroundColor: colors.primarySoft }]}>
                <AppText variant="button" color={on ? colors.white : colors.ink} style={{ fontSize: 15 }}>
                  {f.label}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        {found.length === 0 ? (
          <View style={styles.none}>
            <Welly pose="oops" width={110} />
            <AppText variant="h2" center style={{ marginTop: 8 }}>
              No doctors match “{query.trim() || filter}”
            </AppText>
            <AppText variant="body" color={colors.muted} center style={{ marginTop: 4, marginBottom: 14 }}>
              Try a name, or a speciality like “children” or “skin”.
            </AppText>
            <Button
              title="Clear search"
              kind="secondary"
              small
              onPress={() => {
                setQuery('');
                setFilter('all');
              }}
            />
          </View>
        ) : null}

        {recent.length > 0 ? (
          <>
            <Label>Recent</Label>
            <View style={styles.list}>{recent.map(card)}</View>
          </>
        ) : null}
        {others.length > 0 ? (
          <>
            <Label>{byRating ? 'Top rated' : 'All doctors'}</Label>
            <View style={styles.list}>{others.map(card)}</View>
          </>
        ) : null}
      </Screen>
      {toast.node}
    </View>
  );
}

function IconButtonSmall({ onPress }: { onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={onPress} hitSlop={8} style={styles.clear}>
      <Icon name="x" size={18} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 16,
    minHeight: 52,
  },
  searchInput: { flex: 1, fontFamily: fonts.regular, fontSize: 16, color: colors.ink, minHeight: 48, ...(Platform.OS === 'web' ? { outlineStyle: 'none' } : {}) } as object,
  clear: { width: TAP, height: TAP, alignItems: 'center', justifyContent: 'center', marginRight: -12 },
  chips: { flexDirection: 'row', gap: 8, marginTop: 14 },
  chip: {
    minHeight: TAP,
    paddingHorizontal: 18,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  list: { gap: 12 },
  doc: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 18, paddingHorizontal: 14 },
  docPressed: { backgroundColor: '#FAFBFF', borderColor: colors.primary },
  none: { alignItems: 'center', paddingVertical: 24 },
});
