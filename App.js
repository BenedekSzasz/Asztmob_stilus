// Szász Benedek, 2026

import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Button, Image, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {

  const [content, setContent] = React.useState('Jani')
  const [password, setPassword] = React.useState('')

  function csinal() {
    console.log('Működik......')
    setContent('körte')
  }
  return (
    <View style={styles.container}>
      <View style={styles.headerText}>
        <Text>Fejrész</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.bodyText}>
          {content} {password}
        </Text>

        <View>
          <Text style={styles.bodyText}>Név</Text>
          <TextInput
            style={styles.input}
            onChangeText={text => setContent(text)}
          />
        </View>

        <View>
          <Text style={styles.bodyText}>Jelszó</Text>
          <TextInput
            style={styles.input}
            secureTextEntry={true}
            onChangeText={text => setPassword(text)}
          />
        </View>

        

        <Button
          title='Mehet'
          onPress={csinal}

        />
        <ScrollView style={styles.loremContainer}>
          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Error quasi exercitationem autem aut alias officiis dicta,
            suscipit eaque reiciendis? Incidunt reprehenderit repellat
            perferendis aspernatur enim molestias magni excepturi id veniam.
          </Text>

          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Error quasi exercitationem autem aut alias officiis dicta,
            suscipit eaque reiciendis? Incidunt reprehenderit repellat
            perferendis aspernatur enim molestias magni excepturi id veniam.
          </Text>

          <Image
            source={require('./assets/icon.png')}
            style={{ width: 100, height: 100, alignSelf: 'center' }}
          />

          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Error quasi exercitationem autem aut alias officiis dicta,
            suscipit eaque reiciendis? Incidunt reprehenderit repellat
            perferendis aspernatur enim molestias magni excepturi id veniam.
          </Text>

          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Error quasi exercitationem autem aut alias officiis dicta,
            suscipit eaque reiciendis? Incidunt reprehenderit repellat
            perferendis aspernatur enim molestias magni excepturi id veniam.
          </Text>

          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Error quasi exercitationem autem aut alias officiis dicta,
            suscipit eaque reiciendis? Incidunt reprehenderit repellat
            perferendis aspernatur enim molestias magni excepturi id veniam.
          </Text>

          <Image source={{
            width: 300,
            height: 200,
            uri: "https://picsum.photos/200/300",
          }}></Image>

          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Error quasi exercitationem autem aut alias officiis dicta,
            suscipit eaque reiciendis? Incidunt reprehenderit repellat
            perferendis aspernatur enim molestias magni excepturi id veniam.
          </Text>

          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Error quasi exercitationem autem aut alias officiis dicta,
            suscipit eaque reiciendis? Incidunt reprehenderit repellat
            perferendis aspernatur enim molestias magni excepturi id veniam.
          </Text>

          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Error quasi exercitationem autem aut alias officiis dicta,
            suscipit eaque reiciendis? Incidunt reprehenderit repellat
            perferendis aspernatur enim molestias magni excepturi id veniam.
          </Text>

          <Text style={styles.bodyText}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Error quasi exercitationem autem aut alias officiis dicta,
            suscipit eaque reiciendis? Incidunt reprehenderit repellat
            perferendis aspernatur enim molestias magni excepturi id veniam.
          </Text>
        </ScrollView>

      </View>

      <StatusBar style='auto' />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'gold',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    backgroundColor: 'green',
    width: '100%',
    padding: '10px',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    color: 'brown',
  },
  body: {
    flex: 1,
    backgroundColor: 'lightgreen',
    width: '100%',
    alignItems: 'center',
  },
  bodyText: {
    fontSize: 24,
  },
  input: {
    backgroundColor: 'crimson',
    width: '80%',
    // margin: 'auto',
    height: 30,
    fontSize: 28,
    marginBottom: 5,
  },
  loremContainer: {
    flex: 1,
    backgroundColor: '#dfff6b8f',
    // alignItems: 'center',
    // justifyContent: 'center',
  }
});
