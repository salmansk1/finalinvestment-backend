import { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AdminWithdrawScreen() {
    const [data, setData] = useState([]);

    const load = async () => {
        const token = await AsyncStorage.getItem("token");
        const res = await axios.get(
            "http://192.168.10.35:5000/api/admin/withdrawals/pending",
            { headers: { Authorization: `Bearer ${token}` } }
        );
        setData(res.data);
    };

    const approve = async (id) => {
        const token = await AsyncStorage.getItem("token");
        await axios.post(
            `http://192.168.10.35:5000/api/admin/withdrawals/approve/${id}`,
            {},
            { headers: { Authorization: `Bearer ${token}` } }
        );
        Alert.alert("Approved");
        load();
    };

    const reject = async (id) => {
        const token = await AsyncStorage.getItem("token");
        await axios.post(
            `http://192.168.10.35:5000/api/admin/withdrawals/reject/${id}`,
            { note: "Rejected" },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        Alert.alert("Rejected");
        load();
    };

    useEffect(() => {
        load();
    }, []);

    return (
        <FlatList
            data={data}
            keyExtractor={(i) => i._id}
            renderItem={({ item }) => (
                <View style={{ padding: 15, borderBottomWidth: 1 }}>
                    <Text>User: {item.user.email}</Text>
                    <Text>Amount: ${item.amount}</Text>

                    <TouchableOpacity onPress={() => approve(item._id)}>
                        <Text style={{ color: "green" }}>Approve</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => reject(item._id)}>
                        <Text style={{ color: "red" }}>Reject</Text>
                    </TouchableOpacity>
                </View>
            )}
        />
    );
}