import React, { PropsWithChildren } from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';

const Root = styled(View);
const TitleText = styled(Text);
const SubText = styled(Text);

type Props = PropsWithChildren<{
	title?: string;
	subtitle?: string;
}>;

export function Card({ title, subtitle, children }: Props) {
	return (
		<Root className="bg-white rounded-lg p-4 shadow-soft border border-[color:var(--tw-color-border)]">
			{title ? (
				<TitleText className="text-foreground font-semibold text-base mb-1">
					{title}
				</TitleText>
			) : null}
			{subtitle ? (
				<SubText className="text-[color:var(--tw-color-muted-foreground)] mb-3">
					{subtitle}
				</SubText>
			) : null}
			{children}
		</Root>
	);
}


