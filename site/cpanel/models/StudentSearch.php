<?php

namespace app\models;

use Yii;
use yii\base\Model;
use yii\data\ActiveDataProvider;
use app\models\Student;

/**
 * StudentSearch represents the model behind the search form about `app\models\Student`.
 */
class StudentSearch extends Student
{
    /**
     * @inheritdoc
     */
    public function rules()
    {
        return [
            [['id', 'points', 'rank', 'grade', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13', 'c14', 'c15'], 'integer'],
            [['_id', 'name', 'image', 'created', 'school', 'email', 'rev', 'ref'], 'safe'],
        ];
    }

    /**
     * @inheritdoc
     */
    public function scenarios()
    {
        // bypass scenarios() implementation in the parent class
        return Model::scenarios();
    }

    /**
     * Creates data provider instance with search query applied
     *
     * @param array $params
     *
     * @return ActiveDataProvider
     */
    public function search($params)
    {
        $query = Student::find();

        // add conditions that should always apply here

        $dataProvider = new ActiveDataProvider([
            'query' => $query,
        ]);

        $this->load($params);

        if (!$this->validate()) {
            // uncomment the following line if you do not want to return any records when validation fails
            // $query->where('0=1');
            return $dataProvider;
        }

        // grid filtering conditions
        $query->andFilterWhere([
            'id' => $this->id,
            'created' => $this->created,
            'points' => $this->points,
            'rank' => $this->rank,
            'grade' => $this->grade,
            'c1' => $this->c1,
            'c2' => $this->c2,
            'c3' => $this->c3,
            'c4' => $this->c4,
            'c5' => $this->c5,
            'c6' => $this->c6,
            'c7' => $this->c7,
            'c8' => $this->c8,
            'c9' => $this->c9,
            'c10' => $this->c10,
            'c11' => $this->c11,
            'c12' => $this->c12,
            'c13' => $this->c13,
            'c14' => $this->c14,
            'c15' => $this->c15,
        ]);

        $query->andFilterWhere(['like', '_id', $this->_id])
            ->andFilterWhere(['like', 'name', $this->name])
            ->andFilterWhere(['like', 'image', $this->image])
            ->andFilterWhere(['like', 'school', $this->school])
            ->andFilterWhere(['like', 'email', $this->email])
            ->andFilterWhere(['like', 'rev', $this->rev])
            ->andFilterWhere(['like', 'ref', $this->ref]);

        return $dataProvider;
    }
}
