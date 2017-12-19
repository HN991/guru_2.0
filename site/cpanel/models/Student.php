<?php

namespace app\models;

use Yii;

/**
 * This is the model class for table "student".
 *
 * @property integer $id
 * @property string $_id
 * @property string $name
 * @property string $image
 * @property string $created
 * @property integer $points
 * @property integer $rank
 * @property string $school
 * @property integer $grade
 * @property string $email
 * @property string $rev
 * @property string $ref
 * @property integer $c1
 * @property integer $c2
 * @property integer $c3
 * @property integer $c4
 * @property integer $c5
 * @property integer $c6
 * @property integer $c7
 * @property integer $c8
 * @property integer $c9
 * @property integer $c10
 * @property integer $c11
 * @property integer $c12
 * @property integer $c13
 * @property integer $c14
 * @property integer $c15
 * @property string $last_access
 * @property integer $progress
 */
class Student extends \yii\db\ActiveRecord
{
    /**
     * @inheritdoc
     */
    public static function tableName()
    {
        return 'student';
    }

    /**
     * @inheritdoc
     */
    public function rules()
    {
        return [
            [['image'], 'string'],
            [['created', 'last_access'], 'safe'],
            [['points', 'rank', 'grade', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13', 'c14', 'c15', 'progress'], 'integer'],
            [['_id', 'name'], 'string', 'max' => 255],
            [['school'], 'string', 'max' => 500],
            [['email'], 'string', 'max' => 200],
            [['rev', 'ref'], 'string', 'max' => 250],
        ];
    }

    /**
     * @inheritdoc
     */
    public function attributeLabels()
    {
        return [
            'id' => 'ID',
            '_id' => 'Id',
            'name' => 'Name',
            'image' => 'Image',
            'created' => 'Created',
            'points' => 'Points',
            'rank' => 'Rank',
            'school' => 'School',
            'grade' => 'Grade',
            'email' => 'Email',
            'rev' => 'Rev',
            'ref' => 'Ref',
            'c1' => 'C1',
            'c2' => 'C2',
            'c3' => 'C3',
            'c4' => 'C4',
            'c5' => 'C5',
            'c6' => 'C6',
            'c7' => 'C7',
            'c8' => 'C8',
            'c9' => 'C9',
            'c10' => 'C10',
            'c11' => 'C11',
            'c12' => 'C12',
            'c13' => 'C13',
            'c14' => 'C14',
            'c15' => 'C15',
            'last_access' => 'Last Access',
            'progress' => 'Progress',
        ];
    }
}
