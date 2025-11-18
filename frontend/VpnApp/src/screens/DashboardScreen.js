import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import RNSimpleOpenvpn, { addVpnStateListener, removeVpnStateListener } from 'react-native-simple-openvpn';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../config';

const DashboardScreen = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [vpnState, setVpnState] = useState(null);
  const [servers, setServers] = useState([]);
  const [selectedServer, setSelectedServer] = useState(null);

  useEffect(() => {
    const fetchServers = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const response = await axios.get(`${API_BASE_URL}/api/servers`, {
          headers: { Authorization: token },
        });
        setServers(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchServers();

    const vpnListener = addVpnStateListener((e) => {
      setVpnState(e);
      setIsConnected(e.state === 'CONNECTED');
    });

    return () => {
      removeVpnStateListener(vpnListener);
    };
  }, []);

  const handleToggleConnection = async () => {
    if (!selectedServer) {
      alert('Please select a server.');
      return;
    }

    if (isConnected) {
      try {
        await RNSimpleOpenvpn.disconnect();
      } catch (error) {
        console.error(error);
      }
    } else {
      try {
        await RNSimpleOpenvpn.connect({
          remoteAddress: `${selectedServer.ip_address} 1194`,
          ovpnFileName: 'client',
          assetsPath: 'ovpn/',
          localizedDescription: 'VpnApp',
        });
      } catch (error) {
        console.error(error);
      }
    }
  };

  const renderServer = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.serverItem,
        selectedServer && selectedServer.id === item.id && styles.selectedServer,
      ]}
      onPress={() => setSelectedServer(item)}
    >
      <Text style={styles.serverName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.status}>
        Connection Status: {isConnected ? 'Connected' : 'Disconnected'}
      </Text>
      <Text style={styles.state}>
        VPN State: {vpnState ? vpnState.state : 'N/A'}
      </Text>
      <Text style={styles.message}>
        Message: {vpnState ? vpnState.message : 'N/A'}
      </Text>
      <FlatList
        data={servers}
        renderItem={renderServer}
        keyExtractor={(item) => item.id.toString()}
        style={styles.serverList}
      />
      <Button
        title={isConnected ? 'Disconnect' : 'Connect'}
        onPress={handleToggleConnection}
        disabled={!selectedServer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
  status: {
    fontSize: 18,
    marginBottom: 16,
  },
  state: {
    fontSize: 16,
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  serverList: {
    width: '100%',
    marginBottom: 16,
  },
  serverItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  selectedServer: {
    backgroundColor: '#e0e0e0',
  },
  serverName: {
    fontSize: 16,
  },
});

export default DashboardScreen;
