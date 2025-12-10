import {useState} from "react";
import {EXAMPLES} from "../data";
import Section from "./Section";
import Tabs from "./Tabs";
import TabButton from "./TabButton";

export default function Examples() {
    const [tabName, setTabName] = useState();

    function handleTabChange(selectedTab) {
        setTabName(selectedTab);
    }

    let tabContent = <p>Please select a topic</p>;
    if (tabName) {
        tabContent = (
            <div id="tab-content">
                <h3>{EXAMPLES[tabName].title}</h3>
                <p>{EXAMPLES[tabName].description}</p>
                <pre>
                <code>
                {EXAMPLES[tabName].code}
                </code>
            </pre>
            </div>
        );
    }
    return (
        <>
            <Section title='Examples' id="examples" className="">
                <Tabs buttons={<>
                    <TabButton isActive={tabName === 'components'}
                               onClick={() => handleTabChange('components')}>Components</TabButton>
                    <TabButton isActive={tabName === 'jsx'} onClick={() => handleTabChange('jsx')}>JSX</TabButton>
                    <TabButton isActive={tabName === 'props'}
                               onClick={() => handleTabChange('props')}>Props</TabButton>
                    <TabButton isActive={tabName === 'state'}
                               onClick={() => handleTabChange('state')}>State</TabButton>
                </>}>
                    {tabContent}
                </Tabs>
            </Section>
        </>
    );
}