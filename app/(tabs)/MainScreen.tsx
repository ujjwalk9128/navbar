import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    Platform,
    StatusBar,
    TouchableOpacity,
    Alert,
} from "react-native";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons"; // for hamburger/cross icon
import CustomButton from "@/components/CustomButton";
import Footer from "@/screens/Footer";

const MainScreen = () => {
    const [menuVisible, setMenuVisible] = useState(false);

    return (
        <SafeAreaView style={styles.safeArea}>
            {/* Navbar */}
            <View style={styles.navbarContainer}>
                <View style={styles.navbar}>
                    {/* Website Name */}
                    <View style={styles.navbarName}>
                        <Text style={styles.navbarTitle}>ChatGPTree</Text>
                    </View>

                    {/* Hamburger / Cross Icon */}
                    <TouchableOpacity onPress={() => setMenuVisible(!menuVisible)}>
                        <Ionicons
                            name={menuVisible ? "close" : "menu"} //  toggle icon here
                            size={40}
                            color="#000"
                        />
                    </TouchableOpacity>
                </View>

                {/* Dropdown Menu */}
                {menuVisible && (
                    <View style={styles.dropdownMenu}>

                        <TouchableOpacity style={styles.dropdownItem}>
                            <Text style={[styles.dropdownText, styles.dropdowntextLine]}>View Plans</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.dropdownItem}>
                            <Text style={[styles.dropdownText, styles.dropdowntextLine]}>FAQ</Text>
                        </TouchableOpacity>

                        {/* Start chatting button */}
                        <View style={styles.chatButtonContainer}>
                            <CustomButton
                                title="START CHATTING"
                                onPress={() => Alert.alert("Button Pressed , Thank You ")}
                                buttonStyle={styles.chatButton}
                                textStyle={styles.chatButtonText}
                            />
                        </View>
                    </View>
                )}
            </View>

            {/* Body */}
            <ScrollView contentContainerStyle={styles.bodyContainer}>
                <View style={styles.headingSection}>
                    
                    {/* heading  1 */}
                    <View style={styles.heading1}>

                        <Text style={styles.heading1Text}> AI is going </Text>
                       <Text style={styles.heading1Text}> green.</Text>

                    </View>

                    {/* heading  2 */}
                    <View style={styles.heading2}>
                        <Text style={styles.heading2Text}>
                            Same GPT-4 power. But with ChatGPTree, every month you use it, 
                            we plant a real tree for you—turning everyday AI into everyday action.

                        </Text>

                    </View>

                    {/*  start chatting Button */}

                    <View style={styles.chattingButton}>
                          <CustomButton
                                title="S T A R T  C H A T T I N G  &  P L A N T I N G"
                                onPress={() => Alert.alert("Button Pressed , Thank You ")}
                                buttonStyle={styles.chatButtonheading}
                                textStyle={styles.chatButtonTextheading}
                            />

                    </View>

                    {/* create  a fotter for components  */}
                     
                     <Footer/>
                          


                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
         backgroundColor: "rgba(255,255,255,0.9)",
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    },
    navbarContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
     //   backgroundColor: "rgba(255,255,255,0.9)",
                backgroundColor: "#FBFBF6CC",
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
        marginTop: 30,
        padding:4
    },
    navbar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        height: 70,
    },
    navbarName: {
        justifyContent: "center",
    },
    navbarTitle: {
        fontSize: 30,
        fontWeight: "bold",
        color: "black",
    },
    dropdownMenu: {
        backgroundColor: "rgba(255,255,255,0.95)",
        borderTopWidth: 1,
        borderColor: "#ddd",
        paddingVertical: 10,
        paddingHorizontal: 20,
        gap: 3,
    },
    dropdownItem: {
        paddingVertical: 12,
        paddingHorizontal: 2,
    },
    dropdownText: {
        fontSize: 16,
        fontWeight: "500",
        color: "#333",

    },
    dropdowntextLine: {
        textDecorationLine: "underline",
        textDecorationStyle: "solid",
        textDecorationColor: "black",
        
    
    },
    chatButtonContainer: {
        width: 180,
    },
    chatButton: {
        backgroundColor: "#0B392A",
        borderRadius: 100,
    },
    chatButtonText: {
        fontSize: 15,
        color: "#fff",
    },
    bodyContainer: {
        paddingTop: 80,
        paddingBottom: 100,
    },
    contentBox: {
        backgroundColor: "#fff",
        margin: 16,
        padding: 20,
        borderRadius: 10,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    bodyText: {
        fontSize: 18,
    },
    heading1:{
      //  backgroundColor:'red',
        alignItems:'center',
    
    },
    headingSection:{
        display:'flex',
        flexDirection:'column',
        paddingTop:150,
        gap:10,
        //backgroundColor: "rgba(255,255,255,0.9)",


    },
    heading1Text:{
        fontSize:60,
        color:'#0b392a;'
    },
    heading2:{
        justifyContent:'center',
        alignItems:'center'

    },
    heading2Text:{
        fontSize:18,
        padding:20
    },
    chattingButton:{
        justifyContent:'center',
        marginHorizontal:35
    },
    chatButtonheading:{

        backgroundColor:'#ED6443',
        borderRadius:100
    },
    chatButtonTextheading:{
        color:'#FBFBF6',
        fontWeight:600,
        fontSize:12

    }


});

export default MainScreen;


