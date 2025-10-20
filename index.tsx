import {View} from 'react-native';
import {BarChart as GiftedChart} from 'react-native-gifted-charts';
import {type Element} from '@alfons-app/pdk';
import {type Props} from './editor';

const BarChart: Element<Props> = (props) => {
  return (
    <View>
      <GiftedChart {...props} />
    </View>
  );
};

export default BarChart;
