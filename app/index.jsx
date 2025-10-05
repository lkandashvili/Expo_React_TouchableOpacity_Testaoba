// import { Button } from "@react-navigation/elements";
import { useState } from "react";
import { Alert, Image, StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  const [pressed, setPressed] = useState(false)
  let [bgcolor, setBgColor] = useState("lightblue")



  const customAlert = () => {
    Alert.alert(
      'სათაური',
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro asperiores libero nihil obcaecati qui cupiditate illo ea voluptate, pariatur voluptatum aut, similique dignissimos nemo! Sed quibusdam atque dolore omnis libero.",
    [
      {text: 'გაუქმება', style:'cancel', onPress: ()=> console.log('გაუქმდა')},
      {text: 'თანხმობა', onPress:()=> console.log('ვეთანხმები')},
      {text: 'წაშლა', style:'destructive', onPress:()=> console.log('წაიშალა')}
    ]
    )
    setBgColor("grey");
  }

  const getRandomColor = () => {
    return `hsl(${Math.random() * 360}, 70%, 80%)`;
  };

  const handleImagePress = () => {
    Alert.alert("Pressed!", "Shen exla damachire!");
  };

  const handleImage1Press = () => {
    Alert.alert("Pressed!", "Button-ის ფერი შეიცვალა!");
    const newColor = getRandomColor();
    setBgColor(newColor);
  };


  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{fontSize:40, fontWeight:'600', color:"blue"}}>Rame rume</Text>

      <TouchableOpacity onPress={handleImage1Press} style={{width:"100%", height:"30%"}}>
        <Image style={{width:'100%', height:'100%'}} source={{uri: 'https://cdn.britannica.com/70/234870-050-D4D024BB/Orange-colored-cat-yawns-displaying-teeth.jpg'}}/>
      </TouchableOpacity>


      <TouchableOpacity style={[styles.imageWrapper, {backgroundColor: bgcolor}]}
      onPress={handleImagePress}
      onPressIn={()=>setPressed(true)}
      onPressOut={()=>setPressed(false)}
      activeOpacity={0.85}
      >
        <Text onPress={customAlert} style={{color:'red', fontSize:18, fontWeight:600, borderRadius:12}}>Button</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={customAlert} style={{width:"100%", height:"30%"}}>
          <Image style={{width: '100%', height:'100%'}} source={{uri: 'https://ichef.bbci.co.uk/ace/standard/1800/cpsprodpb/18d0/live/88ff5600-d979-11ef-a5c8-1da73bd59591.jpg'}}/>

        </TouchableOpacity>
{/* 
        <Text>
          OS: {Platform.OS} Version: {Platform.Version}
        </Text> */}


  

    </SafeAreaView>
    
  

  );
}

const styles = StyleSheet.create({
  btn1: {
    backgroundColor:'blue',
    width:"40%", height:"5%",
    alignItems:"center",
    justifyContent:"center"
  },
  btn1Active:{
    backgroundColor:'green',
    width:"40%", height:"5%",
    alignItems:"center",
    justifyContent:"center"
  },
  imageWrapper: {
    backgroundColor: "lightblue",
    padding: 10,
    borderRadius:20,
    overflow:"hidden",
  },
  imageWrapperPressed: {
    backgroundColor: "lightgreen",
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 15,
  },


})