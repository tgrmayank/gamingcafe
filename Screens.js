import React, { useEffect, useMemo, useState } from 'react'
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { C, GAMES, IMG, shadow } from './theme'
import { setConsent } from './Cookie'

function Screen({ children }) {
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </SafeAreaView>
  )
}

const Title = ({ children }) => <Text style={s.title}>{children}</Text>

function SectionHead({ title, action, onPress }) {
  return (
    <View style={s.secHead}>
      <Text style={s.secTitle}>{title}</Text>
      {action ? <Text style={s.secLink} onPress={onPress}>{action}</Text> : null}
    </View>
  )
}

export function Home({ navigation }) {
  const go = (name) => navigation.navigate(name)
  const { width } = useWindowDimensions()
  const small = Math.min(width, 480) < 380
  const h1Size = small ? { fontSize: 19, lineHeight: 23 } : null
  const imgSize = small ? 112 : 132
  const quick = [
    ['PS5 / PS4', IMG.ps5, 'Games'],
    ['Console Games', IMG.console, 'Games'],
    ['Bookings', IMG.bookings, 'Bookings'],
    ['Offers', IMG.offers, 'Offers'],
  ]
  return (
    <Screen>
      <View style={s.bar}>
        <Image source={IMG.logo} style={s.barLogo} resizeMode="contain" />
        <Text style={s.barTxt}>GAMING CAFE</Text>
        <Pressable style={s.bell} onPress={() => navigation.getParent()?.navigate('Notifications')} accessibilityLabel="Notifications">
          <Ionicons name="notifications-outline" size={20} color="#fff" />
          <View style={s.dot} />
        </Pressable>
      </View>

      <View style={s.hero}>
        <View style={s.heroTxt}>
          <Text style={s.tag}>Welcome to Heritage</Text>
          <Text style={s.on}>Game On!</Text>
          <Text style={[s.h1, h1Size]}>THE ULTIMATE</Text>
          <Text style={[s.h1, h1Size, { color: C.cyan }]}>GAMING ZONE</Text>
          <Text style={s.sub}>Games • Fun • Friends</Text>
          <Pressable style={s.cta} onPress={() => go('Bookings')}>
            <Text style={s.ctaT}>Book Your Slot →</Text>
          </Pressable>
        </View>
        <Image source={IMG.ps5} style={[s.heroImg, { width: imgSize, height: imgSize }]} resizeMode="contain" />
      </View>

      <View style={s.quick}>
        {quick.map(([label, img, to]) => (
          <Pressable key={label} style={s.q} onPress={() => go(to)}>
            <Image source={img} style={s.qImg} resizeMode="contain" />
            <Text style={s.qT}>{label}</Text>
          </Pressable>
        ))}
      </View>

      <SectionHead title="Our Games & Tables" action="View All →" onPress={() => go('Games')} />
      <View style={s.grid}>
        {GAMES.slice(2).map((g) => (
          <Pressable key={g.name} style={s.game} onPress={() => navigation.navigate('Bookings', { game: g.name })}>
            <Image source={g.img} style={s.gImg} resizeMode="contain" />
            <View style={{ flex: 1 }}>
              <Text style={s.gName}>{g.name}</Text>
              <Text style={s.gSub}>{g.sub}</Text>
            </View>
          </Pressable>
        ))}
      </View>

      <Pressable onPress={() => go('Bookings')} style={{ marginTop: 16 }}>
        <Image source={IMG.banner} style={s.banner} resizeMode="cover" />
      </Pressable>

      <SectionHead title="Latest Updates" action="View All →" onPress={() => navigation.getParent()?.navigate('Notifications')} />
      <Pressable style={s.upd} onPress={() => navigation.getParent()?.navigate('Notifications')}>
        <Image source={IMG.update} style={s.updImg} resizeMode="cover" />
        <Text style={s.updT}>New Gaming Event: Win Rewards & Enjoy More!</Text>
        <Ionicons name="chevron-forward" size={18} color={C.muted} />
      </Pressable>

      <View style={s.foot}>
        <Text style={s.footLink} onPress={() => navigation.getParent()?.navigate('CookiePolicy')}>Cookie Policy</Text>
        <Text style={s.footTxt}>© {new Date().getFullYear()} Heritage Gaming Cafe</Text>
      </View>
    </Screen>
  )
}

export function Games({ navigation }) {
  return (
    <Screen>
      <Title>Games & Tables</Title>
      {GAMES.map((g) => (
        <View key={g.name} style={s.row}>
          <Image source={g.img} style={s.rowImg} resizeMode="contain" />
          <View style={{ flex: 1 }}>
            <Text style={s.gName}>{g.name}</Text>
            <Text style={s.gSub}>{g.sub}</Text>
          </View>
          <Pressable style={s.bookBtn} onPress={() => navigation.navigate('Bookings', { game: g.name })}>
            <Text style={s.bookT}>Book</Text>
          </Pressable>
        </View>
      ))}
    </Screen>
  )
}

const BK = 'hg_bookings'
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const SLOT_H = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]
const SLOTS = ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM']

function nextDays(n) {
  const out = []
  for (let i = 0; i < n; i++) {
    const d = new Date()
    d.setDate(d.getDate() + i)
    out.push({ key: d.toDateString(), top: i === 0 ? 'Today' : DAYS[d.getDay()], num: d.getDate(), mon: MONTHS[d.getMonth()] })
  }
  return out
}

function Chip({ on, onPress, children, style, disabled }) {
  return (
    <Pressable onPress={disabled ? undefined : onPress} disabled={disabled} style={[s.chip, on && s.chipOn, disabled && s.chipOff, style]}>
      <Text style={[s.chipT, on && { color: '#fff' }, disabled && s.chipTOff]}>{children}</Text>
    </Pressable>
  )
}

export function Bookings({ route }) {
  const days = useMemo(() => nextDays(6), [])
  const [game, setGame] = useState(GAMES[0].name)
  const [day, setDay] = useState(0)
  const [slot, setSlot] = useState(null)
  const [list, setList] = useState([])
  const [msg, setMsg] = useState(null)
  const params = route?.params
  const nowH = new Date().getHours()
  const isPastSlot = (dayIdx, i) => dayIdx === 0 && SLOT_H[i] <= nowH

  useEffect(() => {
    AsyncStorage.getItem(BK)
      .then((v) => {
        if (v) setList(JSON.parse(v))
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (params && params.game) {
      setGame(params.game)
      setMsg(null)
    }
  }, [params])

  const pickGame = (name) => {
    setGame(name)
    setMsg(null)
  }
  const pickDay = (i) => {
    setDay(i)
    setMsg(null)
    // drop the chosen time if it is already over on the newly selected day
    setSlot((cur) => (cur && isPastSlot(i, SLOTS.indexOf(cur)) ? null : cur))
  }
  const pickSlot = (t) => {
    setSlot(t)
    setMsg(null)
  }

  const save = async (next) => {
    setList(next)
    try {
      await AsyncStorage.setItem(BK, JSON.stringify(next))
    } catch (e) {}
  }

  const confirm = () => {
    if (!slot) return setMsg({ ok: false, t: 'Please pick a time slot.' })
    const d = days[day]
    if (isPastSlot(day, SLOTS.indexOf(slot))) {
      setSlot(null)
      return setMsg({ ok: false, t: 'That time has already passed. Pick another slot.' })
    }
    if (list.some((b) => b.game === game && b.date === d.key && b.slot === slot)) return setMsg({ ok: false, t: 'You already booked this slot.' })
    save([{ id: String(Date.now()), game, date: d.key, label: `${d.top}, ${d.num} ${d.mon}`, slot }, ...list])
    setSlot(null)
    setMsg({ ok: true, t: 'Booking confirmed!' })
  }

  return (
    <Screen>
      <Title>Book a Slot</Title>
      <Text style={s.label}>Game</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {GAMES.map((g) => <Chip key={g.name} on={game === g.name} onPress={() => pickGame(g.name)}>{g.name}</Chip>)}
      </ScrollView>

      <Text style={s.label}>Date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {days.map((d, i) => (
          <Pressable key={d.key} onPress={() => pickDay(i)} style={[s.day, day === i && s.chipOn]}>
            <Text style={[s.dayTop, day === i && { color: '#cfeeff' }]}>{d.top}</Text>
            <Text style={[s.dayNum, day === i && { color: '#fff' }]}>{d.num}</Text>
            <Text style={[s.dayTop, day === i && { color: '#cfeeff' }]}>{d.mon}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Text style={s.label}>Time</Text>
      <View style={s.slots}>
        {SLOTS.map((t, i) => <Chip key={t} on={slot === t} disabled={isPastSlot(day, i)} onPress={() => pickSlot(t)}>{t}</Chip>)}
      </View>

      <Pressable style={s.confirm} onPress={confirm}>
        <Text style={s.confirmT}>Confirm Booking</Text>
      </Pressable>
      {msg ? <Text style={[s.msg, { color: msg.ok ? '#0f9d58' : '#d93025' }]}>{msg.t}</Text> : null}

      <SectionHead title="My Bookings" />
      {list.length === 0 ? (
        <Text style={s.empty}>No bookings yet.</Text>
      ) : (
        list.map((b) => (
          <View key={b.id} style={s.ticket}>
            <View style={s.tBar} />
            <View style={{ flex: 1 }}>
              <Text style={s.gName}>{b.game}</Text>
              <Text style={s.gSub}>{b.label} • {b.slot}</Text>
            </View>
            <Text style={s.cancel} onPress={() => save(list.filter((x) => x.id !== b.id))}>Cancel</Text>
          </View>
        ))
      )}
    </Screen>
  )
}

export function Offers({ navigation }) {
  return (
    <Screen>
      <Title>Offers</Title>
      <Image source={IMG.banner} style={s.banner} resizeMode="cover" />
      <View style={[s.row, { marginTop: 14 }]}>
        <Image source={IMG.offers} style={s.rowImg} resizeMode="contain" />
        <View style={{ flex: 1 }}>
          <Text style={s.gName}>30% OFF on your first booking</Text>
          <Text style={s.gSub}>Book a slot to use this offer</Text>
        </View>
        <Pressable style={s.bookBtn} onPress={() => navigation.navigate('Bookings')}><Text style={s.bookT}>Book</Text></Pressable>
      </View>
    </Screen>
  )
}

export function Notifications() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ padding: 16 }}>
      <View style={s.upd}>
        <Image source={IMG.update} style={s.updImg} resizeMode="cover" />
        <Text style={s.updT}>New Gaming Event: Win Rewards & Enjoy More!</Text>
      </View>
    </ScrollView>
  )
}

const PF = 'hg_profile'

export function Profile({ navigation }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [saved, setSaved] = useState(false)
  const [err, setErr] = useState('')

  useEffect(() => {
    AsyncStorage.getItem(PF)
      .then((v) => {
        if (v) {
          const p = JSON.parse(v)
          setName(p.name || '')
          setPhone(p.phone || '')
        }
      })
      .catch(() => {})
  }, [])

  const save = async () => {
    const n = name.trim()
    const ph = phone.replace(/\D/g, '')
    if (!n) return setErr('Please enter your name.')
    if (ph && ph.length !== 10) return setErr('Enter a valid 10-digit mobile number.')
    setErr('')
    setName(n)
    setPhone(ph)
    try {
      await AsyncStorage.setItem(PF, JSON.stringify({ name: n, phone: ph }))
    } catch (e) {}
    setSaved(true)
    setTimeout(() => setSaved(false), 1600)
  }

  return (
    <Screen>
      <Title>Profile</Title>
      <View style={s.card}>
        <Text style={s.label}>Name</Text>
        <TextInput style={s.input} value={name} onChangeText={(v) => { setName(v); setErr('') }} placeholder="Your name" placeholderTextColor={C.muted} />
        <Text style={s.label}>Phone</Text>
        <TextInput style={s.input} value={phone} onChangeText={setPhone} placeholder="Phone number" placeholderTextColor={C.muted} keyboardType="phone-pad" maxLength={14} />
        {err ? <Text style={[s.msg, { color: '#d93025', textAlign: 'left' }]}>{err}</Text> : null}
        <Pressable style={[s.confirm, { marginTop: 14 }]} onPress={save}>
          <Text style={s.confirmT}>{saved ? 'Saved ✓' : 'Save'}</Text>
        </Pressable>
      </View>
      <View style={[s.card, { marginTop: 12 }]}>
        <Pressable style={s.link} onPress={() => navigation.getParent()?.navigate('Notifications')}>
          <Text style={s.linkT}>Notifications</Text>
          <Ionicons name="chevron-forward" size={18} color={C.muted} />
        </Pressable>
        <Pressable style={s.link} onPress={() => navigation.getParent()?.navigate('CookiePolicy')}>
          <Text style={s.linkT}>Cookie Policy</Text>
          <Ionicons name="chevron-forward" size={18} color={C.muted} />
        </Pressable>
        <Pressable style={s.link} onPress={() => setConsent(null)}>
          <Text style={s.linkT}>Reset cookie choice</Text>
          <Ionicons name="refresh" size={18} color={C.muted} />
        </Pressable>
      </View>
    </Screen>
  )
}

const s = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '800', color: C.ink, marginBottom: 12 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingLeft: 12, paddingRight: 10, borderRadius: 20, backgroundColor: C.navy, ...shadow },
  barLogo: { width: 78, height: 44 },
  barTxt: { flex: 1, color: '#cfeeff', fontWeight: '800', fontSize: 12, letterSpacing: 2 },
  bell: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.16)', alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', top: 8, right: 9, width: 8, height: 8, borderRadius: 4, backgroundColor: '#ff3b3b' },
  hero: { marginTop: 14, borderRadius: 24, backgroundColor: C.p, padding: 18, flexDirection: 'row', alignItems: 'center', overflow: 'hidden', ...shadow },
  tag: { alignSelf: 'flex-start', fontSize: 10, fontWeight: '700', color: '#fff', backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, overflow: 'hidden' },
  on: { marginTop: 10, fontSize: 20, fontWeight: '900', fontStyle: 'italic', color: C.cyan },
  h1: { fontSize: 22, fontWeight: '900', fontStyle: 'italic', color: '#fff', lineHeight: 26 },
  sub: { marginTop: 8, fontSize: 12, color: '#dbe8ff' },
  cta: { alignSelf: 'flex-start', marginTop: 14, backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 14 },
  ctaT: { fontWeight: '800', fontSize: 13, color: C.p },
  heroTxt: { flex: 1, minWidth: 0, zIndex: 2 },
  heroImg: { flexShrink: 0, marginRight: -6 },
  quick: { flexDirection: 'row', marginTop: 14, backgroundColor: C.card, borderRadius: 20, paddingVertical: 12, ...shadow },
  q: { flex: 1, alignItems: 'center', gap: 6 },
  qImg: { width: 44, height: 44 },
  qT: { fontSize: 10.5, fontWeight: '700', color: C.ink, textAlign: 'center' },
  secHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 10 },
  secTitle: { fontSize: 16, fontWeight: '800', color: C.ink },
  secLink: { fontSize: 12, fontWeight: '700', color: C.p },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  game: { width: '48.5%', flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, backgroundColor: C.card, borderRadius: 16, ...shadow },
  gImg: { width: 42, height: 42 },
  gName: { fontSize: 13, fontWeight: '800', color: C.ink },
  gSub: { fontSize: 11, color: C.muted, marginTop: 1 },
  banner: { width: '100%', aspectRatio: 2.4, borderRadius: 18 },
  upd: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, backgroundColor: C.card, borderRadius: 16, ...shadow },
  updImg: { width: 54, height: 54, borderRadius: 12 },
  updT: { flex: 1, fontSize: 13, fontWeight: '700', color: C.ink },
  foot: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 24 },
  footLink: { fontSize: 11, fontWeight: '700', color: C.p },
  footTxt: { fontSize: 11, color: C.muted },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, marginBottom: 10, backgroundColor: C.card, borderRadius: 18, ...shadow },
  rowImg: { width: 52, height: 52 },
  bookBtn: { backgroundColor: C.p, paddingHorizontal: 16, paddingVertical: 9, borderRadius: 12 },
  bookT: { color: '#fff', fontWeight: '800', fontSize: 12 },
  label: { fontSize: 12, fontWeight: '700', color: C.muted, marginTop: 16, marginBottom: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999, backgroundColor: C.card, borderWidth: 1, borderColor: C.line },
  chipOn: { backgroundColor: C.p, borderColor: C.p },
  chipT: { fontSize: 12, fontWeight: '700', color: C.ink },
  day: { width: 58, alignItems: 'center', paddingVertical: 8, borderRadius: 16, backgroundColor: C.card, borderWidth: 1, borderColor: C.line },
  dayTop: { fontSize: 10, fontWeight: '600', color: C.muted },
  dayNum: { fontSize: 18, fontWeight: '800', color: C.ink },
  slots: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  confirm: { marginTop: 20, backgroundColor: C.p, paddingVertical: 14, borderRadius: 16, alignItems: 'center' },
  confirmT: { fontWeight: '800', fontSize: 15, color: '#fff' },
  chipOff: { opacity: 0.4 },
  chipTOff: { textDecorationLine: 'line-through', color: C.muted },
  msg: { marginTop: 10, fontWeight: '700', fontSize: 13, textAlign: 'center' },
  empty: { color: C.muted, fontSize: 13 },
  ticket: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, marginBottom: 10, backgroundColor: C.card, borderRadius: 16, ...shadow },
  tBar: { width: 4, alignSelf: 'stretch', borderRadius: 2, backgroundColor: C.cyan },
  cancel: { color: '#d93025', fontWeight: '700', fontSize: 12 },
  card: { backgroundColor: C.card, borderRadius: 18, padding: 16, ...shadow },
  input: { borderWidth: 1, borderColor: C.line, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: C.ink, backgroundColor: C.bg },
  link: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14 },
  linkT: { fontSize: 14, fontWeight: '700', color: C.ink },
})
