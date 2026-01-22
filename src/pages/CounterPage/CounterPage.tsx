import type { FC } from "react";
import { CounterButtons, CounterValue, Logos } from "../../components";

const CounterPage: FC = () => (
    <>
        <Logos />
        <CounterValue />
        <CounterButtons />
    </>
);

export { CounterPage };