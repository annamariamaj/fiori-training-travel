import ExtensionAPI from 'sap/fe/core/ExtensionAPI';
import UI5Event from 'sap/ui/base/Event';
import MessageToast from 'sap/m/MessageToast';
import Button from 'sap/m/Button';

/**
 * Generated event handler.
 *
 * @param this reference to the 'this' that the event handler is bound to.
 * @param event the event object provided by the event provider.
 */
export function onPress(this: ExtensionAPI, event: UI5Event) {
    const travelId = (event.getSource() as Button).getBindingContext()?.getProperty('TravelID');
    MessageToast.show("Custom handler invoked for travel with ID: " + travelId);
}