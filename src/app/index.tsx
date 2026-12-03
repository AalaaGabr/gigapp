import ProfileCard from "@/components/profilecrd";
import { StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <ProfileCard
        name="Aalaa Gabr"
        role="Frontend Developer"
        bio="I am a passionate Mobile Developer using React Native and Expo."
        skills={['React Native', 'JavaScript', 'TypeScript']}
        github="https://github.com/AalaaGabr"
        linkedin="https://www.linkedin.com/in/aalaa-gabr-8a9086256/"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
})