import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Bmi() {    
    const [weight, setWeight] = useState('70');
    const [height, setHeight] = useState('170');
    const [bmi, setBmi] = useState('0');
    const [description, setDescription] = useState('');

    const onPressButton = () => {
        console.log("Calculate button is pressed!!!");
        let output = parseFloat(weight) / ((parseFloat(height) / 100) * (parseFloat(height) / 100));
        setBmi(output.toFixed(2));

        let desc = "";
        if (output < 18.5) {
            desc = "Underweight";
        } else if (output >= 18.5 && output < 25) {
            desc = "Normal";
        } else if (output >= 25 && output < 30) {
            desc = "Overweight";
        } else if (output >= 30 && output < 35) {
            desc = "Obese";
        } else {
            desc = "Extremely Obese";
        }
        setDescription(desc);
    };

    return (
        <View>
            <Text style={{ fontSize: 25 }}>ศภากร แสงมณี</Text>
            <Text style={{ fontSize: 25 }}>67122420004</Text>

            {/* ก้อนที่ 1 */}
            <View
                style={{
                    backgroundColor: 'white',
                    padding: 20,
                    marginVertical: 10,
                    borderRadius: 10,
                    height: 150,
                    justifyContent: 'space-around',
                }}
            >
                <Text style={{ fontSize: 20 }}>Weight (kg.)</Text>
                <TextInput
                    value={weight}
                    onChangeText={(newWeight) => setWeight(newWeight)}
                    style={{ fontSize: 20 }}
                    keyboardType="numeric"
                    placeholder="Input your Weight ..."
                />
            </View>

            {/* ก้อนที่ 2 */}
            <View
                style={{
                    backgroundColor: 'white',
                    padding: 20,
                    marginVertical: 10,
                    borderRadius: 10,
                    height: 150,
                    justifyContent: 'space-around',
                }}
            >
                <Text style={{ fontSize: 20 }}>Height (cm.)</Text>
                <TextInput
                    value={height}
                    onChangeText={(newHeight) => setHeight(newHeight)}
                    style={{ fontSize: 20 }}
                    keyboardType="numeric"
                    placeholder="Input your Height ..."
                />
            </View>

            {/* ก้อนที่ 3 */}
            <View style={{ flexDirection: 'row', marginVertical: 10 }}>
                <View
                    style={{
                        flex: 1,
                        backgroundColor: 'white',
                        marginRight: 10,
                        height: 100,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <Text style={{ fontSize: 20 }}>{bmi}</Text>
                </View>
                <View
                    style={{
                        flex: 1,
                        backgroundColor: 'white',
                        marginLeft: 10,
                        height: 100,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <Text style={{ fontSize: 20, textAlign: 'center' }}>{description}</Text>
                </View>
            </View>

            <TouchableOpacity onPress={onPressButton}>
                <View style={{ padding: 20, backgroundColor: "blue", borderRadius: 40 }}>
                    <Text style={{ fontSize: 30, textAlign: "center", color: 'white' }}>
                        Calculate
                    </Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}