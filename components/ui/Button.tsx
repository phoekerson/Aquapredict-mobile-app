import React from 'react';
import { Pressable, Text, ViewStyle } from 'react-native';
import { styled } from 'nativewind';

type Variant = 'default' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

type Props = {
	title: string;
	onPress?: () => void;
	variant?: Variant;
	size?: Size;
	style?: ViewStyle;
	disabled?: boolean;
};

const StyledPressable = styled(Pressable);
const StyledText = styled(Text);

export function Button({
	title,
	onPress,
	variant = 'default',
	size = 'md',
	style,
	disabled,
}: Props) {
	const sizeClasses =
		size === 'sm' ? 'h-9 px-3' : size === 'lg' ? 'h-12 px-5' : 'h-11 px-4';
	const base =
		'rounded-lg flex-row items-center justify-center active:opacity-90';
	const variants: Record<Variant, string> = {
		default: 'bg-primary shadow-soft',
		outline: 'border border-[color:var(--tw-color-border)]',
		ghost: 'bg-transparent',
	};
	const textVariants: Record<Variant, string> = {
		default: 'text-white',
		outline: 'text-foreground',
		ghost: 'text-foreground',
	};
	return (
		<StyledPressable
			disabled={disabled}
			onPress={onPress}
			className={`${base} ${sizeClasses} ${variants[variant]} ${disabled ? 'opacity-50' : ''}`}
			style={style}
		>
			<StyledText className={`font-semibold ${textVariants[variant]}`}>
				{title}
			</StyledText>
		</StyledPressable>
	);
}


