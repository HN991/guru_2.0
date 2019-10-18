import { Map } from 'immutable';
import { UUID } from 'angular2-uuid';
import { List } from 'immutable';
import { Unit } from './unit.model';

export class Chapter {

    _data: Map<string, any>;

    constructor(data: any = undefined) {
        data = data || { id: 0, name: '', uuid: UUID.UUID() };
        this._data = Map<string, any>(data);
    }

    get id() {
        return <number> this._data.get('id');
    }

    setId(value: number) {
        return new Chapter(this._data.set('id', value));
    }

    get name() {
        // console.log('Get', this._data);
        return <string> this._data.get('name');
    }

    setName(value: string) {
        return new Chapter(this._data.set('name', value));
    }

    get color() {
        return <string> this._data.get('icon');
    }

    setColor(value: string) {
        return new Chapter(this._data.set('icon', value));
    }

    get icon() {
        return <string> this._data.get('icon');
    }

    setIcon(value: string) {
        return new Chapter(this._data.set('icon', value));
    }

    get poster() {
        return <string> this._data.get('poster');
    }

    setPoster(value: string) {
        return new Chapter(this._data.set('poster', value));
    }

    get objective() {
        return <string> this._data.get('objective');
    }

    setObjective(value: string) {
        return new Chapter(this._data.set('objective', value));
    }

    get summary() {
        return <string> this._data.get('summary');
    }

    setSummary(value: string) {
        return new Chapter(this._data.set('summary', value));
    }

    get knowledge() {
        return <number> this._data.get('knowledge');
    }

    setKnowledge(value: number) {
        return new Chapter(this._data.set('knowledge', value));
    }

    get knowledgeColor() {
        return <string> this._data.get('knowledgeColor') == undefined ? '#cccccc' : this._data.get('knowledgeColor');
    }

    setKnowledgeColor(value: string) {
        return new Chapter(this._data.set('knowledgeColor', value));
    }

    get complete() {
        return <boolean> this._data.get('complete');
    }

    setComplete(value: boolean) {
        return new Chapter(this._data.set('complete', value));
    }

    get completeColor() {
        return <string> this._data.get('completeColor');
    }

    setCompleteColor(value: string) {
        return new Chapter(this._data.set('completeColor', value));
    }

    setExam(value: any) {
        return new Chapter(this._data.set('exam', value));
    }

    get exam() {
        return <any> this._data.get('exam');
    }

    setLinks(value: any) {
        return new Chapter(this._data.set('links', value));
    }

    get links() {
        return <any> this._data.get('links');
    }

    setUnits(value: List<Unit>) {
        const c = this._data.set('units', value);
        return new Chapter(c);
    }

    get units() {
        return <List<Unit>> this._data.get('units');
    }

    get free() {
        return <boolean> this._data.get('free');
    }

    get price() {
        return <String> this._data.get('price');
    }

    get courseid() {
        return <String> this._data.get('courseid');
    }

    get product() {
        return <String> this._data.get('product');
    }

    get period() {
        return <String> this._data.get('period');
    }

}
