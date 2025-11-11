import React from 'react';
import { TextInput, TextInputProps } from 'react-native';
import { styled } from 'nativewind';

const StyledInput = styled(TextInput);

export function Input(props: TextInputProps) {
	return (
		<StyledInput
			placeholderTextColor="hsl(142 15% 35%)"
			className="h-11 px-4 rounded-lg border border-[color:var(--tw-color-input)] text-foreground"
			{...props}
		/>
	);
}


