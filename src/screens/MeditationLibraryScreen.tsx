// MeditationLibraryScreen.tsx – Zendy Wellness App Cycle 10
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { fetchMeditationSessions, getOfflineMeditations, downloadMeditationForOffline, fetchUserFavorites, addFavorite, removeFavorite, fetchUserPlayHistory } from '../../services/meditationService';
import { MeditationSession, OfflineMeditation } from '../../types/meditation.types';
import binauralCategories from '../../constants/binauralCategories'; // ['focus', 'sleep', ...]
import theme from '../theme/theme';

const categories = [
{ key: 'focus', label: 'Focus' },
{ key: 'sleep', label: 'Sleep' },
{ key: 'healing', label: 'Healing' },
{ key: 'meditation', label: 'Meditation' },
{ key: 'custom', label: 'Custom' },
];

export default function MeditationLibraryScreen() {
const [selectedCategory, setSelectedCategory] = useState(categories[0].key);
const [sessions, setSessions] = useState<MeditationSession[]>([]);
const [offlineMeditations, setOfflineMeditations] = useState<OfflineMeditation[]>([]);
const [favorites, setFavorites] = useState<string[]>([]);
const [playHistory, setPlayHistory] = useState<string[]>([]);
const [loading, setLoading] = useState(false);
const [downloadId, setDownloadId] = useState<string | null>(null);
const [search, setSearch] = useState('');

useEffect(() => {
setLoading(true);
Promise.all([
fetchMeditationSessions(selectedCategory, 20, 0),
getOfflineMeditations(),
fetchUserFavorites(),
fetchUserPlayHistory()
]).then(([sess, offlineList, favs, history]) => {
setSessions(sess);
setOfflineMeditations(offlineList);
setFavorites(favs);
setPlayHistory(history);
})
.catch(() => {
setSessions([]);
setOfflineMeditations([]);
setFavorites([]);
setPlayHistory([]);
})
.finally(() => setLoading(false));
}, [selectedCategory, downloadId]);

const handleDownload = async (session: MeditationSession) => {
setDownloadId(session.id);
const res = await downloadMeditationForOffline(session);
if (!res.success) {
alert("Download failed: " + res.error);
} else {
setOfflineMeditations(prev =>
[...prev.filter(x => x.sessionId !== session.id), res.offlineMeditation]
);
}
setDownloadId(null);
};

const handleFavorite = async (sessionId: string) => {
if (favorites.includes(sessionId)) {
await removeFavorite(sessionId);
setFavorites(favorites.filter(id => id !== sessionId));
} else {
await addFavorite(sessionId);
setFavorites([...favorites, sessionId]);
}
};

const filteredSessions = sessions.filter(session =>
session.title.toLowerCase().includes(search.toLowerCase())
);
return (
<View style={styles.container}>
<Text style={styles.header}>Meditation Library</Text>
<TextInput
style={styles.searchBar}
placeholder="Search meditation sessions..."
value={search}
onChangeText={setSearch}
/>
<ScrollView horizontal style={styles.categoryTabs}>
{categories.map(cat => (
<TouchableOpacity
key={cat.key}
style={[
styles.tab,
selectedCategory === cat.key && styles.activeTab
]}
onPress={() => setSelectedCategory(cat.key)}
>
<Text style={[
styles.tabText,
selectedCategory === cat.key && styles.activeTabText
]}>{cat.label}</Text>
</TouchableOpacity>
))}
</ScrollView>
{loading ? (
<ActivityIndicator size="large" color={theme.colors.primary} />
) : (
<ScrollView style={styles.sessionList}>
{filteredSessions.map(session => {
const offline = offlineMeditations.find(x => x.sessionId === session.id);
const isFavorite = favorites.includes(session.id);
const played = playHistory.includes(session.id);
return (
<View key={session.id} style={styles.sessionCard}>
<View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
<Text style={styles.sessionTitle}>{session.title}</Text>
<TouchableOpacity onPress={() => handleFavorite(session.id)}>
<Text style={{fontSize:20, color:isFavorite?theme.colors.primary:'#aaa'}}>{isFavorite?'★':'☆'}</Text>
</TouchableOpacity>
</View>
<Text style={styles.sessionDetail}>
{`${session.duration / 60} min • ${session.binauralCategory}`}
{played && <Text style={styles.playedBadge}> {'• Played'}</Text>}
</Text>
<View style={styles.actionRow}>
<TouchableOpacity
style={[
styles.downloadBtn,
offline && styles.downloadedBtn
]}
onPress={() => handleDownload(session)}
disabled={!!offline || downloadId === session.id}
>
<Text>
{offline ? 'Offline ✓' : (downloadId === session.id ? 'Downloading...' : 'Download')}
</Text>
</TouchableOpacity>
<TouchableOpacity
style={styles.playBtn}
onPress={() => alert('Play: ' + session.title)}
>
<Text style={{color: theme.colors.primary}}>Play</Text>
</TouchableOpacity>
</View>
</View>
)
})}
{filteredSessions.length === 0 && (
<Text style={{margin: 18, color: theme.colors.textSecondary}}>No sessions found.</Text>
)}
</ScrollView>
)}
</View>
);
}

const styles = StyleSheet.create({
container: { flex: 1, backgroundColor: theme.colors.background, padding: 12 },
header: { fontSize: 24, fontWeight: 'bold', marginBottom: 12, color: theme.colors.primary },
searchBar: { backgroundColor: '#fff', borderRadius: 8, padding: 8, fontSize: 16, marginBottom: 12, borderColor: theme.colors.card, borderWidth: 1 },
categoryTabs: { flexDirection: 'row', marginBottom: 16 },
tab: { paddingVertical: 8, paddingHorizontal: 18, borderRadius: 18, backgroundColor: theme.colors.card, marginRight: 8 },
activeTab: { backgroundColor: theme.colors.primary },
tabText: { fontSize: 16, color: theme.colors.textSecondary },
activeTabText: { color: '#fff', fontWeight: 'bold' },
sessionList: { flex: 1 },
sessionCard: { backgroundColor: theme.colors.card, marginVertical: 8, padding: 16, borderRadius: 10, elevation: 2 },
sessionTitle: { fontSize: 18, color: theme.colors.textPrimary, fontWeight: '500' },
sessionDetail: { fontSize: 14, color: theme.colors.textSecondary, marginBottom: 10 },
playedBadge: { fontSize: 14, color: theme.colors.success },
actionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
downloadBtn: { padding: 8, backgroundColor: theme.colors.secondary, borderRadius: 8 },
downloadedBtn: { backgroundColor: theme.colors.success },
playBtn: { padding: 8, backgroundColor: theme.colors.primaryLight, borderRadius: 8 }
});