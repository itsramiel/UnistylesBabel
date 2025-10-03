import { Directory, Paths } from "expo-file-system";
import { Button, StyleSheet, Text, View } from "react-native";
import { Component } from "./src/Component";

export default function App() {
  return <Component />;
  // const createDir = () => {
  //   try {
  //     const dir = new Directory(Paths.document, "pdfs");
  //     if (!dir.exists) {
  //       dir.create();
  //       console.log("created");
  //     }
  //   } catch (e) {
  //     console.log(e);
  //   }
  // };
  //
  // const deleteDir = () => {
  //   const dir = new Directory(Paths.document, "pdfs");
  //   if (dir.exists) {
  //     console.log("deleting");
  //     dir.delete();
  //     console.log("deleted");
  //   }
  // };
  //
  // return (
  //   <View style={styles.container}>
  //     <Button title="create dir" onPress={createDir} />
  //     <Button title="delete dir" onPress={deleteDir} />
  //   </View>
  // );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
