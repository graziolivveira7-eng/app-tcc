import { Stack } from 'expo-router';
import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";


export default function Index() {
  return (
    <View style={styles.container}>
            <Stack.Screen
        options={{
        title: 'MenuCity ',
          //headerStyle: { backgroundColor: 'lightblue' },
        }}
      />
      <WebView
        //style={styles.container}
        source={{ uri: 'http://192.168.6.62:8000' }}
      />
      
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});