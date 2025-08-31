function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
      {/* Header ของ Home + ปุ่ม Search */}
      <View style={styles.homeHeader}>
        <Text style={styles.logo}>facebook</Text>
        <TouchableOpacity style={styles.searchButton}>
          <Feather name="search" size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* แถบแท็บด้านบนใต้ Header */}
      <View style={styles.topIcons}>
        <TouchableOpacity style={styles.tabIcon}><Ionicons name="home" size={28} color="#1877F2" /></TouchableOpacity>
        <TouchableOpacity style={styles.tabIcon}><Ionicons name="videocam" size={28} color="gray" /></TouchableOpacity>
        <TouchableOpacity style={styles.tabIcon}><MaterialIcons name="storefront" size={28} color="gray" /></TouchableOpacity>
        <TouchableOpacity style={styles.tabIcon}><Ionicons name="notifications" size={28} color="gray" /></TouchableOpacity>
        <TouchableOpacity style={styles.tabIcon}><Entypo name="menu" size={28} color="gray" /></TouchableOpacity>
      </View>

      {/* Status Input */}
      <View style={styles.statusBox}>
        <Image
          source={{ uri: "https://randomuser.me/api/portraits/men/1.jpg" }}
          style={styles.avatar}
        />
        <TextInput placeholder="คุณกำลังคิดอะไรอยู่" style={styles.input} />
      </View>

      {/* Story Section */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storyRow}>
        {["1", "2", "3", "4"].map((item, i) => (
          <View key={i} style={styles.storyCard}>
            <Image
              source={{ uri: `https://randomuser.me/api/portraits/women/${i + 10}.jpg` }}
              style={styles.storyImage}
            />
            <Text style={styles.storyText}>Story {i + 1}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Feed Post */}
      <View style={styles.postCard}>
        <View style={styles.postHeader}>
          <Image
            source={{ uri: "https://randomuser.me/api/portraits/men/32.jpg" }}
            style={styles.avatar}
          />
          <Text style={{ fontWeight: "bold" }}>ธนากร</Text>
        </View>
        <Text style={{ marginVertical: 8 }}>มันเกิดอะไรขึ้น</Text>
        <Image
          source={{ uri: "https://i.imgur.com/7wD0I6H.png" }}
          style={styles.postImage}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  homeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderBottomWidth: 0.5,
    borderColor: "#ccc",
  },
  logo: { fontSize: 28, fontWeight: "bold", color: "#1877F2" },
  searchButton: { padding: 5 },
  topIcons: { flexDirection: "row", justifyContent: "space-around", marginVertical: 10 },
  tabIcon: { padding: 5 },
  container: { flex: 1, backgroundColor: "#fff" },
  statusBox: { flexDirection: "row", alignItems: "center", padding: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: "#ddd", borderRadius: 20, paddingHorizontal: 12, height: 36 },
  storyRow: { paddingVertical: 10, paddingLeft: 10 },
  storyCard: { width: 80, height: 120, marginRight: 8, borderRadius: 12, overflow: "hidden", alignItems: "center" },
  storyImage: { width: 80, height: 100, borderRadius: 12 },
  storyText: { fontSize: 12, marginTop: 2, textAlign: "center" },
  postCard: { backgroundColor: "#fff", marginBottom: 10, padding: 10, borderBottomWidth: 0.5, borderColor: "#ddd" },
  postHeader: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  postImage: { width: "100%", height: 200, borderRadius: 10, marginTop: 8 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
