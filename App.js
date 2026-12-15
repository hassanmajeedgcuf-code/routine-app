
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar
} from "react-native";

const models = ["ChatGPT", "Gemini", "Claude", "DeepSeek"];

export default function App() {
  const [model, setModel] = useState("ChatGPT");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  function sendMessage() {
    if (!message.trim()) return;

    setMessages([
      ...messages,
      { text: message.trim(), type: "user" }
    ]);

    setMessage("");
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.logo}>✦ MINI MIND AI</Text>
      <Text style={styles.subtitle}>
        Your AI Assistant, All in One Place
      </Text>

      <Text style={styles.heading}>Choose Your AI Model</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {models.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.model,
              model === item && styles.activeModel
            ]}
            onPress={() => setModel(item)}
          >
            <Text style={styles.modelText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.welcome}>
        <Text style={styles.welcomeTitle}>
          How can I help you today?
        </Text>
        <Text style={styles.subtitle}>
          Ask anything. Explore everything.
        </Text>
      </View>

      <ScrollView style={styles.chat}>
        {messages.map((item, index) => (
          <View key={index} style={styles.message}>
            <Text style={styles.messageText}>
              {item.text}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Ask Mini Mind AI..."
          placeholderTextColor="#9299B4"
          value={message}
          onChangeText={setMessage}
        />

        <TouchableOpacity
          style={styles.send}
          onPress={sendMessage}
        >
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        MINI MIND AI • Powered by Intelligence
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D1020",
    paddingTop: 60,
    paddingHorizontal: 20
  },
  logo: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#A995FF"
  },
  subtitle: {
    color: "#9299B4",
    marginTop: 8,
    fontSize: 13
  },
  heading: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 12
  },
  model: {
    backgroundColor: "#202844",
    padding: 13,
    borderRadius: 20,
    marginRight: 9
  },
  activeModel: {
    backgroundColor: "#A995FF"
  },
  modelText: {
    color: "white",
    fontWeight: "bold"
  },
  welcome: {
    alignItems: "center",
    marginTop: 65
  },
  welcomeTitle: {
    color: "white",
    fontSize: 23,
    fontWeight: "bold"
  },
  chat: {
    flex: 1,
    marginTop: 25
  },
  message: {
    backgroundColor: "#252D49",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10
  },
  messageText: {
    color: "white",
    fontSize: 15
  },
  inputArea: {
    flexDirection: "row",
    marginBottom: 15,
    gap: 8
  },
  input: {
    flex: 1,
    backgroundColor: "#202844",
    color: "white",
    borderRadius: 15,
    padding: 15
  },
  send: {
    backgroundColor: "#A995FF",
    width: 52,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center"
  },
  sendText: {
    color: "#101426",
    fontSize: 22,
    fontWeight: "bold"
  },
  footer: {
    color: "#777F9D",
    textAlign: "center",
    marginBottom: 15,
    fontSize: 11
  }
});
