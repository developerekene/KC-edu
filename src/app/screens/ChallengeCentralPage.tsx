import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppSelector } from "../redux/hooks";
import { requireAuthAccess } from "../utils/notificationService";
import BackButton from "../components/common/BackButton";

const challenges = [
  {
    id: "1",
    title: "Water Supply Crisis",
    urgency: "High",
    category: "Infrastructure",
    duration: "30–45 mins",
    difficulty: "Hard",
    shortDescription:
      "A growing city is facing severe water shortages due to climate change and aging infrastructure.",
    context:
      "Reservoir levels are critically low, pipe leakages are frequent, and population growth is putting pressure on limited resources.",
    objective:
      "Design a sustainable water distribution strategy that balances demand, cost, and long-term resilience.",
    skills: [
      "Critical Thinking",
      "Systems Design",
      "Resource Management",
      "Basic Programming Logic",
    ],
    learningOutcomes: {
      gameMode: [
        "Understand trade-offs in public policy decisions",
        "Learn how short-term actions affect long-term sustainability",
        "Practice decision-making under constraints",
      ],
      codingMode: [
        "Learn JavaScript variables and objects",
        "Understand conditional logic (if/else)",
        "Simulate real-world systems using code",
      ],
    },
    modes: ["GAME", "CODE"],
    gameplay: {
      initialState: {
        budget: 100,
        publicTrust: 70,
        sustainability: 50,
        waterReserve: 40,
        populationSatisfaction: 65,
      },
      metricsExplanation: {
        budget: "Funds available for city projects",
        publicTrust: "How much citizens trust leadership",
        sustainability: "Long-term water system health",
        waterReserve: "Remaining usable water supply",
        populationSatisfaction: "Daily quality of life",
      },
      winConditions: {
        sustainability: 75,
        publicTrust: 60,
        waterReserve: 50,
      },
      failConditions: {
        budget: 0,
        publicTrust: 20,
        waterReserve: 10,
      },
      decisions: [
        {
          id: "decision-1",
          phase: "Early Crisis",
          prompt:
            "Water levels have dropped to critical levels. What is your first move?",
          options: [
            {
              id: "option-1",
              label: "Introduce immediate water rationing",
              impact: {
                budget: +10,
                publicTrust: -15,
                sustainability: +10,
                waterReserve: +5,
                populationSatisfaction: -10,
              },
              feedback: "Rationing slows water loss but frustrates citizens.",
            },
            {
              id: "option-2",
              label: "Repair leaking pipelines",
              impact: {
                budget: -30,
                publicTrust: +10,
                sustainability: +20,
                waterReserve: +10,
              },
              feedback:
                "Infrastructure repair improves efficiency but is costly.",
            },
          ],
        },
        {
          id: "decision-2",
          phase: "Public Response",
          prompt:
            "Public protests arise due to restrictions. How do you respond?",
          options: [
            {
              id: "option-3",
              label: "Launch a public education campaign",
              impact: {
                budget: -10,
                publicTrust: +20,
                populationSatisfaction: +10,
              },
              feedback: "Transparency builds trust and calms the population.",
            },
            {
              id: "option-4",
              label: "Increase enforcement and penalties",
              impact: {
                publicTrust: -25,
                sustainability: +5,
                populationSatisfaction: -20,
              },
              feedback:
                "Strict enforcement protects resources but damages morale.",
            },
          ],
        },
      ],
    },
    codingMode: {
      targetAudience: "Beginner",
      language: "JavaScript",
      narrative:
        "Instead of making decisions directly, you will write simple JavaScript code to control the city’s water system.",
      conceptsTaught: ["Variables", "Objects", "Functions", "Conditional Logic"],
      initialCodeState: `
      let city = {
        budget: 100,
        publicTrust: 70,
        sustainability: 50,
        waterReserve: 40
      };
      `,
      tasks: [
        {
          id: "code-task-1",
          title: "Control Water Rationing",
          lesson: "Variables store data that can change over time.",
          instruction:
            "Write a function that applies water rationing and updates the city's stats.",
          starterCode: `
      function applyRationing(city) {
        // Your code here
      }
      `,
          expectedLogic:
            "If rationing is applied, increase sustainability and waterReserve, but decrease publicTrust.",
          solutionHint: "Use city.propertyName += value",
          sampleSolution: `
      function applyRationing(city) {
        city.sustainability += 10;
        city.waterReserve += 5;
        city.publicTrust -= 15;
      }
      `,
        },
        {
          id: "code-task-2",
          title: "Check Win or Fail Conditions",
          lesson: "Conditional statements allow programs to make decisions.",
          instruction:
            "Write a function that checks if the city has won or failed.",
          starterCode: `
      function checkCityStatus(city) {
        // return "WIN", "FAIL", or "CONTINUE"
      }
      `,
          expectedLogic: "Use if/else conditions to compare values.",
          sampleSolution: `
      function checkCityStatus(city) {
        if (city.waterReserve <= 10 || city.publicTrust <= 20) {
          return "FAIL";
        }
      
        if (city.sustainability >= 75 && city.publicTrust >= 60) {
          return "WIN";
        }
      
        return "CONTINUE";
      }
      `,
        },
      ],
      completionReward: {
        unlockedSkill: "JavaScript Basics",
        badge: "First Code Simulation",
      },
    },
    completion: {
      reflectionPrompt:
        "Which decision or line of code had the biggest impact on the city’s future?",
      rewards: {
        xp: 500,
        badges: ["Crisis Thinker", "Logic Builder"],
      },
    },
  },
];

const ChallengeCentralPage: React.FC<any> = ({ navigation }) => {
  const user = useAppSelector((state) => state.user);
  const isLoggedIn = Boolean(user?.isLoggedIn);

  const ChallengeCard = ({ item }: { item: any }) => (
    <View style={styles.challengeCard}>
      <Text style={styles.cardMetaTop}>
        {item.category} · {item.difficulty} · {item.urgency} Urgency
      </Text>
      <Text style={styles.challengeTitle}>{item.title}</Text>
      <Text style={styles.shortDescription}>{item.shortDescription}</Text>

      <Text style={styles.modesLine}>
        Game Mode · JavaScript Coding Mode · {item.duration}
      </Text>

      <TouchableOpacity
        activeOpacity={0.88}
        style={styles.takeBtn}
        onPress={() => {
          if (!requireAuthAccess(navigation, isLoggedIn, "Mind Challenges")) {
            return;
          }
          navigation.navigate("ChallengeDetailScreen", { challenge: item });
        }}
      >
        <Text style={styles.takeBtnText}>
          {isLoggedIn ? "Enter Situation Room" : "Sign In to Start"}
        </Text>
        <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.topBarTitle}>Mind Challenges</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={challenges}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChallengeCard item={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.heroCard}>
            <Text style={styles.heroEyebrow}>Situation Room Simulations</Text>
            <Text style={styles.heroTitle}>
              Solve Real-World Systems Challenges
            </Text>
            <Text style={styles.heroSub}>
              Play strategic trade-off scenarios or solve them with live JavaScript logic to qualify toward Mentor status.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default ChallengeCentralPage;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC", paddingTop: 36 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  topBarTitle: { fontSize: 17, fontWeight: "900", color: "#0F172A" },
  listContent: { paddingHorizontal: 16, paddingBottom: 60 },
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
  },
  heroEyebrow: { fontSize: 12, fontWeight: "700", color: "#93C5FD" },
  heroTitle: {
    fontSize: 21,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 4,
  },
  heroSub: {
    fontSize: 13,
    color: "#CBD5E1",
    lineHeight: 19,
    marginTop: 6,
  },
  challengeCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cardMetaTop: {
    fontSize: 12,
    fontWeight: "800",
    color: "#2563EB",
    marginBottom: 5,
  },
  challengeTitle: { fontSize: 20, fontWeight: "900", color: "#0F172A" },
  shortDescription: {
    marginTop: 6,
    fontSize: 13.5,
    color: "#475569",
    lineHeight: 20,
  },
  modesLine: {
    marginTop: 12,
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
  },
  takeBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 16,
  },
  takeBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14.5 },
});