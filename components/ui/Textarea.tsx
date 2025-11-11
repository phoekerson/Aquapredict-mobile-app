import React from 'react';
import { TextInput, TextInputProps } from 'react-native';
import { styled } from 'nativewind';

const StyledInput = styled(TextInput);

export function Textarea(props: TextInputProps) {
	return (
		<StyledInput
			multiline
			placeholderTextColor="hsl(142 15% 35%)"
			className="min-h-24 px-4 py-3 rounded-lg border border-[color:var(--tw-color-input)] text-foreground"
			textAlignVertical="top"
			{...props}
		/>
	);
}


