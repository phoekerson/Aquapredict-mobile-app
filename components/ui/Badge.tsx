import React, { PropsWithChildren } from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';

const Root = styled(View);
const Label = styled(Text);

type Variant = 'default' | 'success' | 'warning' | 'danger';

export function Badge({
	children,
	variant = 'default',
}: PropsWithChildren<{ variant?: Variant }>) {
	const map: Record<Variant, string> = {
		default: 'bg-secondary text-foreground',
		success: 'bg-[rgba(16,185,129,0.15)] text-[rgb(16,95,60)]',
		warning: 'bg-[rgba(234,179,8,0.15)] text-[rgb(133,77,14)]',
		danger: 'bg-[rgba(239,68,68,0.15)] text-[rgb(153,27,27)]',
	};
	return (
		<Root className={`px-2 py-1 rounded-full ${map[variant]} self-start`}>
			<Label className="text-xs font-semibold">{children}</Label>
		</Root>
	);
}


