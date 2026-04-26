import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const ACCENT = '#E8FF47';
const BG = '#F0EDE7';
const DARK = '#0E0E0E';

const profile = {
  name: '刘同学',
  role: 'AI 应用开发工程师 / 后端开发方向',
  school: '湖南农业大学 · 教育技术学（本科）',
  location: '湖南长沙',
  email: '2714698410@qq.com',
  github: 'github.com/qiyan233',
  githubUrl: 'https://github.com/qiyan233',
  jobIntent: 'AI 应用开发 / 后端开发实习或初级岗位（大模型方向优先）',
};

const openUrl = (url) => {
  Linking.openURL(url).catch(() => {});
};

export default function Index() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.statusPill}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>求职中</Text>
      </View>

      <View style={styles.heroCard}>
        <Text style={styles.eyebrow}>PORTFOLIO</Text>
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.role}>{profile.role}</Text>
        <Text style={styles.description}>
          专注 AI 应用、RAG、Agent 与后端工程落地，期待参与真实产品的构建与迭代。
        </Text>

        <View style={styles.intentBox}>
          <Text style={styles.intentLabel}>求职意向</Text>
          <Text style={styles.intentText}>{profile.jobIntent}</Text>
        </View>
      </View>

      <View style={styles.infoGrid}>
        <InfoCard label="学校" value={profile.school} />
        <InfoCard label="所在地" value={profile.location} />
      </View>

      <View style={styles.actionRow}>
        <Pressable
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          onPress={() => openUrl(`mailto:${profile.email}`)}
        >
          <Text style={styles.primaryButtonText}>发送邮件</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
          onPress={() => openUrl(profile.githubUrl)}
        >
          <Text style={styles.secondaryButtonText}>GitHub</Text>
        </Pressable>
      </View>

      <View style={styles.contactCard}>
        <Text style={styles.contactLabel}>Email</Text>
        <Text style={styles.contactValue}>{profile.email}</Text>
        <Text style={styles.contactLabel}>GitHub</Text>
        <Text style={styles.contactValue}>{profile.github}</Text>
      </View>
    </ScrollView>
  );
}

function InfoCard({ label, value }) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 72,
    paddingBottom: 42,
  },
  statusPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: DARK,
    marginBottom: 18,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: '#4ade80',
  },
  statusText: {
    color: ACCENT,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  heroCard: {
    backgroundColor: '#fff',
    borderRadius: 28,
    padding: 26,
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.08)',
  },
  eyebrow: {
    color: 'rgba(0,0,0,0.3)',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 14,
  },
  name: {
    color: DARK,
    fontSize: 44,
    fontWeight: '900',
    letterSpacing: -1.8,
    marginBottom: 8,
  },
  role: {
    color: DARK,
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 24,
    marginBottom: 18,
  },
  description: {
    color: 'rgba(0,0,0,0.5)',
    fontSize: 14,
    lineHeight: 23,
    fontWeight: '500',
  },
  intentBox: {
    marginTop: 24,
    padding: 16,
    borderRadius: 18,
    backgroundColor: DARK,
  },
  intentLabel: {
    color: 'rgba(255,255,255,0.34)',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.4,
    marginBottom: 7,
  },
  intentText: {
    color: ACCENT,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '800',
  },
  infoGrid: {
    gap: 10,
    marginTop: 14,
  },
  infoCard: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.74)',
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.07)',
  },
  infoLabel: {
    color: 'rgba(0,0,0,0.33)',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 5,
  },
  infoValue: {
    color: DARK,
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 20,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  primaryButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 15,
    backgroundColor: DARK,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '900',
  },
  secondaryButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 15,
    backgroundColor: ACCENT,
  },
  secondaryButtonText: {
    color: DARK,
    fontSize: 14,
    fontWeight: '900',
  },
  pressed: {
    opacity: 0.76,
    transform: [{ scale: 0.98 }],
  },
  contactCard: {
    marginTop: 16,
    padding: 20,
    borderRadius: 20,
    backgroundColor: DARK,
  },
  contactLabel: {
    color: 'rgba(255,255,255,0.35)',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  contactValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 14,
  },
});
