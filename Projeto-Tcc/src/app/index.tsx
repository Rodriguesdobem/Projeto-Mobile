import {View, StyleSheet, Text, Image} from 'react-native'
import Logo from '../images/logo.png'


export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text>Cadastro</Text>
      </View>
        <View style={styles.boxtop}>
          <Image source={Logo} style={{width: 150, height: 150}}/>
          <Text>Bem Vindo de Volta Castro!</Text>
        </View>
          <View style={styles.boxmid}></View>
          <View style={styles.boxbottom}></View>
          </View>

  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'red',
  },

  header: {
    flex: 0.5,
    backgroundColor: 'red',
  },

  boxtop: {
    flex: 1,
    backgroundColor: 'blue',
  },

  boxmid: {
    flex: 1,
    backgroundColor: 'green',
  },

  boxbottom: {
     flex: 1,
    backgroundColor: 'yellow',
  },
})