import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import CustomSelect from './CustomSelect';

const meta: Meta<typeof CustomSelect> = {
  title: 'Components/CustomSelect',
  component: CustomSelect,
  decorators: [(Story) => <div className="p-8 w-80"><Story /></div>],
  argTypes: {
    label: { control: 'text' },
    options: { control: 'object' },
    value: { control: false },
    onChange: { action: 'selected' },
    className: { control: 'text' },
  }
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default",
  render: (args) => {
    const [currentValue, setCurrentValue] = useState('Pagamento');

    return (
      <CustomSelect
        {...args}
        value={currentValue}
        onChange={(newValue) => {
          setCurrentValue(newValue);
          args.onChange?.(newValue);
        }}
      />
    );
  },
  args: {
    label: 'Tipo de transação',
    options: ['Pagamento', 'Transferência', 'Depósito'],
  },
};