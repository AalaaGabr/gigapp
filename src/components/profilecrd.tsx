import { Image, Linking, Pressable, StyleSheet, Text, View } from "react-native";

interface ProfileCardProps {
    name: string;
    role: string;
    bio?: string;
    image?: string;
    skills?: string[];
    github?: string;
    linkedin?: string;
}
export default function ProfileCard({ name, role, bio, skills, github, linkedin }: ProfileCardProps) {
    return (
        <View style={styles.card}>
            <Image source={require('../../assets/images/www.jpeg')}
                style={styles.image} />
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.role}>{role}</Text>
            <Text style={styles.bio}>{bio}</Text>
            {skills && skills.length > 0 && (
                <View style={styles.skills}>
                    {skills.map((skill, index) => (
                        <Text key={index} style={styles.skill}>
                            {skill}
                        </Text>
                    ))}
                </View>
            )}
            <View style={styles.socialLinks}>
                {github && (
                    <Pressable onPress={() => Linking.openURL(github)}>
                        <Text style={styles.socialText}>GitHub</Text>
                    </Pressable>
                )}

                {linkedin && (
                    <Pressable onPress={() => Linking.openURL(linkedin)}>
                        <Text style={styles.socialText}>LinkedIn</Text>
                    </Pressable>
                )}
            </View>.
            <Pressable
                style={styles.contactButton}
                onPress={() => Linking.openURL('mailto:aalaa.gabr@gmail.com')}
            >
                <Text style={styles.contactText}>Contact Me</Text>
            </Pressable>
        </View>
    )
}


const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        padding: 25,
        borderRadius: 25,
        alignItems: 'center',
        width: '90%',
        elevation: 5,
    },

    name: {

        fontSize: 26,
        fontWeight: 'bold',
        color: '#20234F',
        marginTop: 15,
    },

    role: {
        fontSize: 16,
        color: '#7955D9',
        marginTop: 8,
    },
    image: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 4,
        borderColor: '#D8C8FF',
    },
    bio: {
        fontSize: 14,
        color: '#666666',
        marginTop: 12,
        lineHeight: 22,
        textAlign: 'left',
    },
    skills: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 12,
    },
    skill: {
        backgroundColor: '#E0E0E0',
        color: '#333333',
        padding: 8,
        borderRadius: 16,
        marginRight: 8,
        marginBottom: 8,
    },
    socialLinks: {
        flexDirection: 'row',
        gap: 20,
        marginTop: 20,
    },

    socialText: {
        color: '#7955D9',
        fontSize: 16,
        fontWeight: 'bold',
    },
    contactButton: {
        backgroundColor: '#7955D9',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,
        marginTop: 20,
    },

    contactText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
})             