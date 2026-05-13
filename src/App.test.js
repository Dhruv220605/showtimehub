import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from './store/index';
import App from './App';

test('renders app header without crashing', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );
  // Match "Showtimehub" across the split span using a function
  const headerElement = screen.getByText((content, element) => {
    return element.tagName.toLowerCase() === 'div' && element.className === 'logo' && element.textContent === 'Showtimehub';
  });
  expect(headerElement).toBeInTheDocument();
});
