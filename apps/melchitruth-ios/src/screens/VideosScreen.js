import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  RefreshControl, TextInput, Image, ActivityIndicator,
} from 'react-native';
import { fetchAllVideos } from '../youtube';

const STATUS_META = {
  public:   { label: 'PUBLIC',    color: '#4caf50' },
  private:  { label: 'PRIVATE',   color: '#f44336' },
  unlisted: { label: 'UNLISTED',  color: '#ff9800' },
  unknown:  { label: '?',         color: '#666' },
};

const FILTERS = ['all', 'public', 'private', 'unlisted'];

function formatViews(n) {
  if (!n) return '—';
  const v = parseInt(n, 10);
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`;
  return String(v);
}

function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: '2-digit' });
}

function VideoCard({ item }) {
  const meta = STATUS_META[item.privacyStatus] ?? STATUS_META.unknown;
  return (
    <View style={s.card}>
      {item.thumbnail ? (
        <Image source={{ uri: item.thumbnail }} style={s.thumb} />
      ) : (
        <View style={[s.thumb, { backgroundColor: '#1a1a1a' }]} />
      )}
      <View style={s.info}>
        <Text style={s.title} numberOfLines={2}>{item.title}</Text>
        <View style={s.row}>
          <Text style={[s.badge, { color: meta.color }]}>{meta.label}</Text>
          <Text style={s.stat}>{formatViews(item.stats?.views)} views</Text>
          <Text style={s.date}>{formatDate(item.publishedAt)}</Text>
        </View>
      </View>
    </View>
  );
}

export default function VideosScreen({ token, onSignOut }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const load = useCallback(async () => {
    setError(null);
    setProgress(0);
    try {
      const data = await fetchAllVideos(token, n => setProgress(n));
      // Sort newest first
      data.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
      setVideos(data);
    } catch (e) {
      setError(e.message);
    }
  }, [token]);

  useEffect(() => {
    setLoading(true);
    load().finally(() => setLoading(false));
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const displayed = videos.filter(v => {
    if (filter !== 'all' && v.privacyStatus !== filter) return false;
    if (search && !v.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const counts = FILTERS.reduce((acc, f) => {
    acc[f] = f === 'all' ? videos.length : videos.filter(v => v.privacyStatus === f).length;
    return acc;
  }, {});

  if (loading) {
    return (
      <View style={s.center}>
        <ActivityIndicator color="#c8a84b" size="large" />
        {progress > 0 && <Text style={s.prog}>Loading {progress} videos…</Text>}
      </View>
    );
  }

  if (error) {
    return (
      <View style={s.center}>
        <Text style={s.errText}>{error}</Text>
        <TouchableOpacity style={s.retryBtn} onPress={() => { setLoading(true); load().finally(() => setLoading(false)); }}>
          <Text style={s.retryTxt}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={s.root}>
      {/* Header */}
      <View style={s.header}>
        <Text style={s.headTitle}>MelchiTruth</Text>
        <TouchableOpacity onPress={onSignOut}>
          <Text style={s.signOut}>Sign out</Text>
        </TouchableOpacity>
      </View>

      {/* Filter tabs */}
      <View style={s.tabs}>
        {FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[s.tab, filter === f && s.tabActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[s.tabTxt, filter === f && s.tabTxtActive]}>
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Search */}
      <TextInput
        style={s.search}
        placeholder="Search…"
        placeholderTextColor="#555"
        value={search}
        onChangeText={setSearch}
      />

      {/* List */}
      <FlatList
        data={displayed}
        keyExtractor={i => i.id}
        renderItem={({ item }) => <VideoCard item={item} />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#c8a84b" />}
        ListEmptyComponent={<Text style={s.empty}>No videos match.</Text>}
        ItemSeparatorComponent={() => <View style={s.sep} />}
      />
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0a0a0a' },
  center: { flex: 1, backgroundColor: '#0a0a0a', alignItems: 'center', justifyContent: 'center' },
  prog: { color: '#888', marginTop: 16 },
  errText: { color: '#f44336', textAlign: 'center', margin: 24 },
  retryBtn: { backgroundColor: '#c8a84b', paddingHorizontal: 24, paddingVertical: 10, borderRadius: 6 },
  retryTxt: { color: '#000', fontWeight: '700' },

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12 },
  headTitle: { color: '#c8a84b', fontSize: 20, fontWeight: '700' },
  signOut: { color: '#555', fontSize: 13 },

  tabs: { flexDirection: 'row', paddingHorizontal: 8, marginBottom: 8 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 6, marginHorizontal: 2 },
  tabActive: { backgroundColor: '#1a1a1a' },
  tabTxt: { color: '#555', fontSize: 11, fontWeight: '600' },
  tabTxtActive: { color: '#c8a84b' },

  search: { marginHorizontal: 12, marginBottom: 8, backgroundColor: '#141414',
    borderRadius: 8, paddingHorizontal: 14, paddingVertical: 10, color: '#fff', fontSize: 14 },

  card: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 10 },
  thumb: { width: 100, height: 56, borderRadius: 4, backgroundColor: '#111' },
  info: { flex: 1, marginLeft: 10, justifyContent: 'center' },
  title: { color: '#e0e0e0', fontSize: 13, lineHeight: 18, marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  badge: { fontSize: 10, fontWeight: '700' },
  stat: { color: '#666', fontSize: 11 },
  date: { color: '#444', fontSize: 11, marginLeft: 'auto' },
  sep: { height: 1, backgroundColor: '#141414', marginLeft: 122 },
  empty: { color: '#555', textAlign: 'center', marginTop: 48 },
});
