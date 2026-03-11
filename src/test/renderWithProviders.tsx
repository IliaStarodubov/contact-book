import type { PropsWithChildren, ReactElement } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import contactsReducer from "@/store/contactsSlice";
import type { RootState } from "@/store";

interface ExtendedRenderOptions extends Omit<RenderOptions, "wrapper"> {
    preloadedState?: { contacts: RootState["contacts"] };
}

export const createTestStore = (
    preloadedState?: ExtendedRenderOptions["preloadedState"],
) => {
    return configureStore({
        reducer: {
            contacts: contactsReducer,
        },
        preloadedState,
    });
};

export type TestStore = ReturnType<typeof createTestStore>;

export const renderWithProviders = (
    ui: ReactElement,
    { preloadedState, ...renderOptions }: ExtendedRenderOptions = {},
) => {
    const store = createTestStore(preloadedState);

    const Wrapper = ({ children }: PropsWithChildren) => {
        return <Provider store={store}>{children}</Provider>;
    };

    return {
        store,
        ...render(ui, { wrapper: Wrapper, ...renderOptions }),
    };
};
