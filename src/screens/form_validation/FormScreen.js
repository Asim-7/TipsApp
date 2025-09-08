import React, { useRef } from 'react';
import { View, Text, TextInput, Button, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useForm } from './FormContext';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const FormScreen = () => {
    const { formData, errors, updateField, submitForm } = useForm();

    // useRef for input references
    const emailRef = useRef(null);
    const phoneRef = useRef(null);

    const focusNextField = (nextRef) => {
        nextRef.current?.focus();
    };

    return (
        <SafeAreaProvider>

            <SafeAreaView style={{ flex: 1 }}>

                <ScrollView style={styles.container}>
                    <Text style={styles.title}>Registration Form</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Name</Text>
                        <TextInput
                            style={[styles.input, errors.name && styles.inputError]}
                            value={formData.name}
                            onChangeText={(text) => updateField('name', text)}
                            placeholder="Enter your name"
                            returnKeyType="next"
                            onSubmitEditing={() => focusNextField(emailRef)}
                        />
                        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            ref={emailRef}
                            style={[styles.input, errors.email && styles.inputError]}
                            value={formData.email}
                            onChangeText={(text) => updateField('email', text)}
                            placeholder="Enter your email"
                            keyboardType="email-address"
                            returnKeyType="next"
                            onSubmitEditing={() => focusNextField(phoneRef)}
                        />
                        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Phone</Text>
                        <TextInput
                            ref={phoneRef}
                            style={[styles.input, errors.phone && styles.inputError]}
                            value={formData.phone}
                            onChangeText={(text) => updateField('phone', text)}
                            placeholder="Enter your phone"
                            keyboardType="phone-pad"
                            returnKeyType="done"
                            onSubmitEditing={submitForm}
                        />
                        {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}
                    </View>

                    <TouchableOpacity style={styles.submitButton} onPress={submitForm}>
                        <Text style={styles.submitButtonText}>Submit Form</Text>
                    </TouchableOpacity>
                </ScrollView>

            </SafeAreaView>

        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 15,
        borderRadius: 8,
        fontSize: 16,
    },
    inputError: {
        borderColor: 'red',
    },
    errorText: {
        color: 'red',
        marginTop: 5,
    },
    submitButton: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
    },
    submitButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default FormScreen;