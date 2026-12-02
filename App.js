
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar
} from 'react-native';

const stories = [
  { name: 'Seu story', color: '#8B5CF6' },
  { name: 'Lucas', color: '#EC4899' },
  { name: 'Mariana', color: '#06B6D4' },
  { name: 'Pedro', color: '#F59E0B' },
  { name: 'Ana', color: '#10B981' }
];

const posts = [
  {
    user: 'Lucas Silva',
    location: 'São Paulo, Brasil',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800',
    caption: 'A vida é feita de momentos! ✨',
    likes: 124
  },
  {
    user: 'Mariana',
    location: 'Praia',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
    caption: 'Que lugar incrível! 🌊',
    likes: 256
  }
];

export default function App() {
  const [liked, setLiked] = useState({});
  const [tab, setTab] = useState('Início');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#09090F" />

      <View style={styles.header}>
        <Text style={styles.logo}>VIBRA<Text style={styles.dot}>.</Text></Text>
        <View style={styles.headerIcons}>
          <Text style={styles.icon}>♡</Text>
          <Text style={styles.icon}>✉</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.stories}>
          <Text style={styles.sectionTitle}>Stories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {stories.map((story, i) => (
              <TouchableOpacity key={i} style={styles.story}>
                <View style={[styles.storyCircle, { borderColor: story.color }]}>
                  <Text style={styles.storyEmoji}>👤</Text>
                </View>
                <Text style={styles.storyName}>{story.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <Text style={styles.sectionTitle}>Seu feed</Text>

        {posts.map((post, i) => (
          <View key={i} style={styles.post}>
            <View style={styles.postHeader}>
              <View style={styles.avatar}>
                <Text>👤</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.username}>{post.user}</Text>
                <Text style={styles.location}>{post.location}</Text>
              </View>
              <Text style={styles.more}>•••</Text>
            </View>

            <Image source={{ uri: post.image }} style={styles.postImage} />

            <View style={styles.actions}>
              <TouchableOpacity onPress={() =>
                setLiked({ ...liked, [i]: !liked[i] })
              }>
                <Text style={[styles.action, liked[i] && styles.red]}>
                  {liked[i] ? '♥' : '♡'}
                </Text>
              </TouchableOpacity>
              <Text style={styles.action}>◯</Text>
              <Text style={styles.action}>➤</Text>
            </View>

            <Text style={styles.likes}>
              {post.likes + (liked[i] ? 1 : 0)} curtidas
            </Text>
            <Text style={styles.caption}>
              <Text style={styles.username}>{post.user} </Text>
              {post.caption}
            </Text>
            <Text style={styles.comments}>Ver todos os comentários</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.bottom}>
        {['Início', 'Buscar', 'Criar', 'Vídeos', 'Perfil'].map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setTab(item)}
            style={styles.navItem}
          >
            <Text style={[styles.navText, tab === item && styles.active]}>
              {item === 'Início' ? '⌂' :
               item === 'Buscar' ? '⌕' :
               item === 'Criar' ? '＋' :
               item === 'Vídeos' ? '▶' : '◉'}
            </Text>
            <Text style={[styles.navLabel, tab === item && styles.active]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09090F' },
  header: {
    height: 60, paddingHorizontal: 18,
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1, borderBottomColor: '#20202B'
  },
  logo: { color: '#FFFFFF', fontSize: 27, fontWeight: '900', letterSpacing: 2 },
  dot: { color: '#A855F7' },
  headerIcons: { flexDirection: 'row', gap: 22 },
  icon: { color: '#FFFFFF', fontSize: 27 },
  stories: { paddingVertical: 18 },
  sectionTitle: {
    color: '#FFFFFF', fontSize: 18,
    fontWeight: 'bold', marginHorizontal: 16,
    marginBottom: 14, marginTop: 12
  },
  story: { alignItems: 'center', marginLeft: 15, width: 65 },
  storyCircle: {
    width: 62, height: 62, borderRadius: 31,
    borderWidth: 2, alignItems: 'center',
    justifyContent: 'center', backgroundColor: '#20202B'
  },
  storyEmoji: { fontSize: 25 },
  storyName: { color: '#BBBBCC', fontSize: 11, marginTop: 6 },
  post: { marginBottom: 25 },
  postHeader: {
    flexDirection: 'row', alignItems: 'center',
    padding: 13, gap: 10
  },
  avatar: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: '#282037',
    alignItems: 'center', justifyContent: 'center'
  },
  username: { color: '#FFFFFF', fontWeight: 'bold' },
  location: { color: '#9999AA', fontSize: 11 },
  more: { color: '#FFFFFF', fontSize: 20 },
  postImage: { width: '100%', height: 330, backgroundColor: '#20202B' },
  actions: { flexDirection: 'row', padding: 12, gap: 18 },
  action: { color: '#FFFFFF', fontSize: 27 },
  red: { color: '#F43F5E' },
  likes: { color: '#FFFFFF', fontWeight: 'bold', marginHorizontal: 13 },
  caption: { color: '#DDDDDD', margin: 13, marginBottom: 8 },
  comments: { color: '#777788', marginHorizontal: 13, fontSize: 12 },
  bottom: {
    height: 65, flexDirection: 'row',
    justifyContent: 'space-around', alignItems: 'center',
    backgroundColor: '#11111A',
    borderTopWidth: 1, borderTopColor: '#282838'
  },
  navItem: { alignItems: 'center' },
  navText: { color: '#9999AA', fontSize: 23 },
  navLabel: { color: '#9999AA', fontSize: 9 },
  active: { color: '#A855F7' }
});
