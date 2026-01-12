import C01_DerivedTotal from "./C01_DerivedTotal.jsx";
import C02_ControlledUncontrolled from "./C02_ControlledUncontrolled.jsx";
import C03_DebouncedSearch from "./C03_DebouncedSearch.jsx";
import C04_CounterWithStep from "./C04_CounterWithStep.jsx";
import C05_AppButtonDemo from "./C05_AppButtonDemo.jsx";
import C06_Accordion from "./C06_Accordion.jsx";
import C07_MultiStepForm from "./C07_MultiStepForm.jsx";
import C08_DynamicFields from "./C08_DynamicFields.jsx";
import C09_PasswordStrength from "./C09_PasswordStrength.jsx";
import C10_ToastNotifications from "./C10_ToastNotifications.jsx";
import C11_CopyClipboard from "./C11_CopyClipboard.jsx";
import C12_ThemeToggle from "./C12_ThemeToggle.jsx";
import C13_EffectDependencies from "./C13_EffectDependencies.jsx";
import C14_AbortController from "./C14_AbortController.jsx";
import C15_SkeletonLoader from "./C15_SkeletonLoader.jsx";
import C16_FilterSearchSort from "./C16_FilterSearchSort.jsx";
import C17_KeyboardShortcut from "./C17_KeyboardShortcut.jsx";
import C18_OptimisticProfile from "./C18_OptimisticProfile.jsx";
import C19_PaginationUrl from "./C19_PaginationUrl.jsx";
import C20_UseToggle from "./C20_UseToggle.jsx";
import C21_PortalModal from "./C21_PortalModal.jsx";
import C22_CompoundTabs from "./C22_CompoundTabs.jsx";
import C23_MemoList from "./C23_MemoList.jsx";
import C24_DragDropList from "./C24_DragDropList.jsx";
import C25_FileUploadPreview from "./C25_FileUploadPreview.jsx";

const challenges = [
  {
    id: "c01",
    title: "Derived State: Total Price",
    description: "Show cart items and compute total with reduce/useMemo.",
    Component: C01_DerivedTotal
  },
  {
    id: "c02",
    title: "Controlled vs Uncontrolled",
    description: "Two inputs with read button (useState + useRef).",
    Component: C02_ControlledUncontrolled
  },
  {
    id: "c03",
    title: "Debounced Search",
    description: "Debounce input by 400ms and display filtered results.",
    Component: C03_DebouncedSearch
  },
  {
    id: "c04",
    title: "Counter with Step",
    description: "Step input validates number and increments/decrements by step.",
    Component: C04_CounterWithStep
  },
  {
    id: "c05",
    title: "Reusable Button Component",
    description: "AppButton with variant + disabled styles.",
    Component: C05_AppButtonDemo
  },
  {
    id: "c06",
    title: "Accordion (FAQ)",
    description: "One open at a time with toggle behavior.",
    Component: C06_Accordion
  },
  {
    id: "c07",
    title: "Multi-step Form",
    description: "Personal, Address, Review steps with validation.",
    Component: C07_MultiStepForm
  },
  {
    id: "c08",
    title: "Dynamic Skill Fields",
    description: "Add/remove skills with stable ids.",
    Component: C08_DynamicFields
  },
  {
    id: "c09",
    title: "Password Strength Meter",
    description: "Score by length, number, and symbol.",
    Component: C09_PasswordStrength
  },
  {
    id: "c10",
    title: "Toast Notifications",
    description: "Multiple toasts auto-hide after 3 seconds.",
    Component: C10_ToastNotifications
  },
  {
    id: "c11",
    title: "Copy to Clipboard",
    description: "Clipboard API with 1 second feedback.",
    Component: C11_CopyClipboard
  },
  {
    id: "c12",
    title: "Dark/Light Theme",
    description: "Persist theme in localStorage and apply body class.",
    Component: C12_ThemeToggle
  },
  {
    id: "c13",
    title: "useEffect Dependencies",
    description: "Fetch user data when userId changes.",
    Component: C13_EffectDependencies
  },
  {
    id: "c14",
    title: "AbortController Fetch",
    description: "Abort previous request when query changes.",
    Component: C14_AbortController
  },
  {
    id: "c15",
    title: "Skeleton Loader",
    description: "Show skeletons while loading and then content.",
    Component: C15_SkeletonLoader
  },
  {
    id: "c16",
    title: "Filter + Search + Sort",
    description: "Pipeline filter, search, then sort.",
    Component: C16_FilterSearchSort
  },
  {
    id: "c17",
    title: "Keyboard Shortcut",
    description: "Ctrl + K focuses the search input.",
    Component: C17_KeyboardShortcut
  },
  {
    id: "c18",
    title: "Optimistic Profile",
    description: "Optimistic save with revert on failure.",
    Component: C18_OptimisticProfile
  },
  {
    id: "c19",
    title: "Pagination + URL Sync",
    description: "Sync page with ?page= and update URL on change.",
    Component: C19_PaginationUrl
  },
  {
    id: "c20",
    title: "Custom Hook: useToggle",
    description: "Return value, toggle, setOn, setOff; used twice.",
    Component: C20_UseToggle
  },
  {
    id: "c21",
    title: "Portal Modal",
    description: "Render portal outside root and close on ESC.",
    Component: C21_PortalModal
  },
  {
    id: "c22",
    title: "Compound Tabs",
    description: "Tabs.List, Tabs.Tab, Tabs.Panel with context.",
    Component: C22_CompoundTabs
  },
  {
    id: "c23",
    title: "Memoization",
    description: "React.memo list items with stable handlers.",
    Component: C23_MemoList
  },
  {
    id: "c24",
    title: "Drag and Drop List",
    description: "Reorder list with HTML5 drag events.",
    Component: C24_DragDropList
  },
  {
    id: "c25",
    title: "File Upload Preview",
    description: "Preview image before submit and revoke URL.",
    Component: C25_FileUploadPreview
  }
];

export default challenges;
