// create footer section for ChatGPTree

import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const Footer = () => {

    // fetchingb the current year 

    const year = new Date().getFullYear();

  return (
    <View style={styles.footerSection}>
      
      {/*  footer  */}

      <View style={styles.footerContainer}>

        {/*  footer row in single row */}

        <View style={styles.footerTop}>

        </View>

        {/* Footer  bottom */}

        <View style={styles.footerBottom}>

            {/* footer text container */}

            <View style={styles.botomFotterTextContainer}>

                <Text style={styles.bottomFooterText}>
                    ChatGPTree aims to be the next generation of AI, 
                    empowering users with cutting-edge technology while offering a 
                    simple way for every user to make a positive impact on the planet.
                </Text>

            </View>

            {/* botttom Footer Year */}

            <View style={styles.bottomFooterCopyright}>
                  <Text style={styles.Copyright}>

                      © {year}

                  </Text>
            </View>

        </View>

      </View>
    </View>
  )
}

const styles=StyleSheet.create({
    footerSection:{
        backgroundColor:'#0b3829',
        padding:10,


    },
    footerContainer:{
       // backgroundColor:'blue',
       // padding:20,
        display:'flex',
        flexDirection:'column'

    },
    footerTop:{

    },
    footerBottom:{
        display:'flex',
        flexDirection:'column',
        // justifyContent:'flex-start'
    },
    botomFotterTextContainer:{
        //  backgroundColor:'red'

    },
    bottomFooterText:{
        fontSize:10,
        color:'#fbfbf6',
        fontWeight:900

    },
    bottomFooterCopyright:{

    },
    Copyright:{
        color:'#fbfbf6'
    }
     

})

export default Footer