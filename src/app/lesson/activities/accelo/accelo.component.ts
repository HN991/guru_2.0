import { Component, OnInit } from '@angular/core';
import { DeviceMotion, DeviceMotionAccelerationData, DeviceMotionAccelerometerOptions } from '@ionic-native/device-motion';

@Component({
  selector: 'app-accelo',
  templateUrl: './accelo.component.html',
  styleUrls: ['./accelo.component.scss']
})
export class AcceloComponent implements OnInit {

  accelo_options: DeviceMotionAccelerometerOptions = {
    frequency: 100
  };
  constructor(private deviceMotion: DeviceMotion) {
    this.deviceMotion.watchAcceleration(this.accelo_options).subscribe(
      (acceleration: DeviceMotionAccelerationData) => {
        console.log(acceleration);
      }
    );
  }

  ngOnInit() {

  }

}
