import { MockInstance, describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Folder from './folder'
import MyComponentWrapper from '~/mocks/mockProviders';
 
function renderComponent(toggle: MockInstance | Function = () => {}) {
    return render(
        <MyComponentWrapper>
            <Folder
                folder={{
                    "id": "cloi09axp000qrpshx6uyxugk",
                    "name": "Child Folder",
                    "isFolder": true,
                    "folderId": "clltx23it0009rp1yslk71sdu",
                    "userId": null,
                    "pages": [],
                    "folders": []
                }}
                id={1}
                setShowChildren={() => {}}
                showChildren={true}
                toggle={toggle}
                toggleFolderEdit={() => {}}
            />
        </MyComponentWrapper>
    );
};

describe('folder name visibility', () => { 
    it('should display folder name', () => {
        const render = renderComponent();
        const folderName = screen.getByTestId('folder-name');

        expect(folderName.textContent).toBe('Child Folder');

        render.unmount();
    });
});

describe('folder click', () => {
    it('should call toggle when clicking on button wrapping folder', () => {
        const mocks = { toggle: (id) => id };
        const mockToggle = vi.spyOn(mocks, 'toggle');
        const render = renderComponent(mockToggle);
        const toggleButton = screen.getByTestId('toggle-button');

        fireEvent.click(toggleButton);

        expect(mockToggle).toHaveBeenCalledWith(1);
        
        render.unmount();
    });
});
