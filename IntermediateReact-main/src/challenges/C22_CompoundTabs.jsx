import { createContext, useContext, useState } from "react";

const TabsContext = createContext(null);

function Tabs({ children, defaultValue }) {
  const [value, setValue] = useState(defaultValue);
  return (
    <TabsContext.Provider value={{ value, setValue }}>
      {children}
    </TabsContext.Provider>
  );
}

function TabsList({ children }) {
  return <div className="tabs">{children}</div>;
}

function TabsTab({ value, children }) {
  const ctx = useContext(TabsContext);
  const active = ctx.value === value;
  return (
    <button
      className={`tab ${active ? "active" : ""}`}
      onClick={() => ctx.setValue(value)}
    >
      {children}
    </button>
  );
}

function TabsPanel({ value, children }) {
  const ctx = useContext(TabsContext);
  if (ctx.value !== value) return null;
  return <div>{children}</div>;
}

Tabs.List = TabsList;
Tabs.Tab = TabsTab;
Tabs.Panel = TabsPanel;

export default function C22_CompoundTabs() {
  return (
    <Tabs defaultValue="details">
      <Tabs.List>
        <Tabs.Tab value="details">Details</Tabs.Tab>
        <Tabs.Tab value="reviews">Reviews</Tabs.Tab>
        <Tabs.Tab value="shipping">Shipping</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="details">
        <p>Product details go here.</p>
      </Tabs.Panel>
      <Tabs.Panel value="reviews">
        <p>Reviews are shown here.</p>
      </Tabs.Panel>
      <Tabs.Panel value="shipping">
        <p>Shipping information displayed here.</p>
      </Tabs.Panel>
    </Tabs>
  );
}
