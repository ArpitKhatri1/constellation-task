import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

const MissionControl = () => {
  return (
    <div className="flex flex-1 w-full  pl-5 pb-10">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize={"75%"} className="space-y-3">
          <MissionControlComponent />
          <div>Satellite Connections</div>
          <MissionControlTable />
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel>
          <ConfigurationComponent />
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
};
const MissionControlTable = () => {
  return <div>table</div>;
};
const MissionControlComponent = () => {
  return (
    <div className="flex justify-between pr-5 gap-8">
      <MissionHeaderComponent title="Constellation" desc="edda" />
      <MissionHeaderComponent title="Constellation" desc="edda" />
      <MissionHeaderComponent title="Constellation" desc="edda" />
      <MissionHeaderComponent title="Constellation" desc="edda" />
      <MissionHeaderComponent title="Constellation" desc="edda" />
    </div>
  );
};

const MissionHeaderComponent = ({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) => {
  return (
    <div className="bg-gray-200 space-y-3 px-3 py-2 rounded-lg flex flex-1 flex-col">
      <div className="text-lg">{title}</div>
      <div>{desc}</div>
    </div>
  );
};

const ConfigurationComponent = () => {
  return (
    <div className="w-full flex flex-col h-full ">
      <div>Configuration</div>
      <div className="w-full mt-auto">
        <div>Control</div>
        <div className="flex  gap-4 text-center justify-center">
          <div className="flex flex-col gap-3">
            <ConfigurationButton>Initialize</ConfigurationButton>
            <ConfigurationButton>Launch</ConfigurationButton>
            <ConfigurationButton>Start</ConfigurationButton>
          </div>
          <div className="flex flex-col gap-3">
            <ConfigurationButton>Shutdown</ConfigurationButton>
            <ConfigurationButton>Land</ConfigurationButton>
            <ConfigurationButton>Stop</ConfigurationButton>
          </div>
        </div>
      </div>
    </div>
  );
};

const ConfigurationButton = ({ children }: { children: React.ReactNode }) => {
  return <div className="p-2 bg-neutral-300 rounded-lg">{children}</div>;
};
export default MissionControl;
