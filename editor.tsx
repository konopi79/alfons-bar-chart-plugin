import {useState} from "react";
import {
  type zod,
  InspectorTabs,
  type PluginDefinition,
  createSchemaBuilder, type AlfonsControl,
} from '@alfons-app/pdk';
import type {barDataItem as TBarDataItem} from "gifted-charts-core/dist/BarChart/types";
import {Controller, useFormContext} from "react-hook-form";
import {DataBarVerticalAscendingFilled} from '@fluentui/react-icons';
import {name} from './package.json';

const CustomDataControl: AlfonsControl<TBarDataItem> = ({fieldProps: {control, name}}) => {
  const {setValue, getValues} = useFormContext();
  const [fieldValue, setFieldValue] = useState(JSON.stringify(getValues(name)))

  return (
    <div className="flex flex-col gap-1">
      <Controller
        control={control}
        name={name}
        render={({field: {value, onChange, ...restField}}) => {
          return (<textarea
            value={fieldValue}
            onChange={(e) => {
              setFieldValue(e.target.value)
            }}
            {...restField}
          />);
        }}
      />
      <button onClick={() => {
        setValue(name, JSON.parse(fieldValue))
      }}>Set data
      </button>
    </div>
  );
};

const $ = createSchemaBuilder(name);

const schema = $.object({
  data: $.array(
    $.object({
      value: $.number().finite(),
      label: $.string(),
    }))
    .default([])
    .setupInspector({
      control: 'Data', // '@konopi79/alfons-bar-chart-plugin:CustomDataControl',
      tab: 'DataBarVerticalAscendingFilled',
    }),
  width: $.number().default(300).setupInspector({control: 'Numeric'}),
  height: $.number().default(300).setupInspector({control: 'Numeric'}),
  rulesType: $.string().default("solid").setupInspector({
    control: 'Select',
    options: ["solid", "dashed", "dotted"],
  }),
  rulesColor: $.string().default("#333333").setupInspector({control: 'ColorPicker'}),
  frontColor: $.string().default("#000000").setupInspector({
    control: 'ColorPicker',
    tab: InspectorTabs.Style
  }),
  barWidth: $.number().default(30).setupInspector({
    control: 'Numeric',
    tab: InspectorTabs.Style,
  }),
});

const Definition = {
  Icon: () => <DataBarVerticalAscendingFilled/>,
  schema,
  shouldAllowChild: () => () => false,
  controls: {
    CustomDataControl,
  },
} satisfies PluginDefinition;

export default Definition;

export type Props = zod.infer<typeof Definition.schema>
